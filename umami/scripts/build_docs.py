#!/usr/bin/env python3
"""Build the docs and mirror the static site into the committed `docs/` folder.

The docs sources (great-docs.yml, user_guide/, skills/) live in `umami/docs-source/`. The build
writes to `umami/docs-source/_site/`, which is ephemeral and gitignored (Great Docs regenerates
that directory on every build). This wrapper runs the build and then
mirrors `_site/` into the repo-root **`docs/`** directory, which IS committed to git. Publishing
is then just: commit `docs/`, push, and `git pull` on the server (nginx serves `docs/` statically).

Run it with a GitHub token. Without one the anonymous API rate limit can silently cost the site
its changelog page or version badge:

    GH_TOKEN=$(gh auth token) python3 umami/scripts/build_docs.py
"""

from __future__ import annotations

import re
import shutil
import subprocess
import sys
from pathlib import Path

_SCRIPT_DIR = Path(__file__).resolve().parent
UMAMI_DIR = _SCRIPT_DIR.parent  # umami/  (Great Docs project root, holds pyproject.toml)
DOCS_SOURCE = UMAMI_DIR / 'docs-source'  # great-docs.yml, user_guide/, skills/
REPO_ROOT = UMAMI_DIR.parent  # repo root
SITE = DOCS_SOURCE / '_site'  # build output (ephemeral, gitignored)
DEST = REPO_ROOT / 'docs'  # committed, served statically by the web server

# Files the site must contain for AI agents. Great Docs reports success even when
# llms-full.txt is skipped (it prints "Could not import <package>" and moves on), so the
# only reliable check is the output itself.
REQUIRED_OUTPUTS = [
    'llms.txt',
    'llms-full.txt',
    'skill.md',
    '.well-known/agent-skills/index.json',
    '.well-known/agent-skills/umami-analytics/SKILL.md',
    '.well-known/skills/default/SKILL.md',
    'user-guide/index.html',
    'reference/index.html',
    'sitemap.xml',
    'robots.txt',
    'search.json',
    'changelog.html',  # missing when the GitHub API rate limit is hit; see the docstring
]
USER_GUIDE_DIR = DOCS_SOURCE / 'user_guide'
SKILL_FILE = DOCS_SOURCE / 'skills' / 'umami-analytics' / 'SKILL.md'


def _guide_titles() -> list[str]:
    """Titles from the user guide frontmatter, in sidebar order."""
    titles = []
    for qmd in sorted(USER_GUIDE_DIR.glob('*.qmd')):
        for line in qmd.read_text(encoding='utf-8').splitlines()[1:12]:
            if line.startswith('title:'):
                titles.append(line.split(':', 1)[1].strip().strip('"'))
                break
    return titles


def verify_site(site: Path) -> list[str]:
    """Return a list of problems with the built site. Empty means it is publishable."""
    problems = [f'missing {rel}' for rel in REQUIRED_OUTPUTS if not (site / rel).is_file()]
    if problems:
        return problems

    full = (site / 'llms-full.txt').read_text(encoding='utf-8')
    if 'This is the User Guide documentation' not in full:
        problems.append('llms-full.txt has no User Guide section (user_guide/ not picked up)')
    for title in _guide_titles():
        if f'### {title}\n' not in full:  # Great Docs adds this heading for pages that open with prose
            problems.append(f'llms-full.txt is missing the guide page "{title}"')

    skill_src = SKILL_FILE.read_text(encoding='utf-8')
    for rel in ('skill.md', '.well-known/agent-skills/umami-analytics/SKILL.md', '.well-known/skills/default/SKILL.md'):
        if (site / rel).read_text(encoding='utf-8') != skill_src:
            problems.append(f'{rel} is not the hand-written skill from {SKILL_FILE.relative_to(UMAMI_DIR)}')

    robots = (site / 'robots.txt').read_text(encoding='utf-8')
    for name in ('llms.txt', 'llms-full.txt'):
        if f'Llms-txt: https://mkennedy.codes/docs/umami-python/{name}' not in robots:
            problems.append(f'robots.txt does not list {name}')
    return problems


def append_user_guide(site: Path) -> int:
    """Add the user guide, the skill and llms-full.txt to llms.txt; return the number of guide pages.

    Great Docs 0.18.0 lists only the API reference there; the release after it should list the guide too.
    The pages, their order and their titles come from the sidebar it generated. Finding none is an error:
    the sidebar's format has changed.
    """
    llms = site / 'llms.txt'
    text = llms.read_text(encoding='utf-8')
    if '### User Guide' in text:
        print('llms.txt: Great Docs lists the user guide itself now, so append_user_guide() can go')
        return 0
    config = (DOCS_SOURCE / 'great-docs.yml').read_text(encoding='utf-8')
    site_url = re.search(r'(?m)^site_url:\s*["\']?([^"\'\s]+)', config)
    if site_url is None:
        raise SystemExit('llms.txt: great-docs.yml has no site_url, so there is no address to link the guide to')
    base = site_url[1]
    quarto = (DOCS_SOURCE / '_quarto' / 'default' / '_quarto.yml').read_text(encoding='utf-8')
    guide = re.search(r'(?ms)^ *- id: user-guide\n(.*?)(?=^ *- id: |\Z)', quarto)

    pages = 0
    loose: list[str] = []  # pages outside any section, such as the guide's index
    sections: list[str] = []
    section_indent = None
    entry = re.compile(r'^( *)- (?:section: (.+)|text: (.+)\n +href: (user-guide/\S+)\.qmd)$', re.MULTILINE)
    for m in entry.finditer(guide.group(1) if guide else ''):
        indent = len(m[1])
        title = (m[2] or m[3]).strip('"\'')
        if m[2]:
            section_indent = indent
            sections += ['', f'#### {title}', '']
            continue
        inside = section_indent is not None and indent > section_indent
        (sections if inside else loose).append(f'- [{title}]({base}{m[4]}.html)')
        pages += 1
    if pages == 0:
        raise SystemExit('llms.txt: no user guide pages found in the generated _quarto.yml; its format has changed')

    lines = ['### User Guide', *([''] if loose else []), *loose, *sections, '', '### Agent Skill and Full Context', '']
    lines.append(f'- [Agent Skill (SKILL.md)]({base}skill.md): how to use the package, in one page for AI agents')
    lines.append(
        f'- [Full Documentation (llms-full.txt)]({base}llms-full.txt): the API reference and guide in one file'
    )
    llms.write_text(text.rstrip() + '\n\n' + '\n'.join(lines) + '\n', encoding='utf-8')
    return pages


def main() -> int:
    # Always the latest Great Docs, never a copy from the project venv. --with-editable installs the
    # package beside it so it can be imported; without that llms-full.txt is silently skipped.
    cmd = [
        'uvx',
        '--python',
        '3.14',
        '--from',
        'great-docs@latest',
        '--with-editable',
        str(UMAMI_DIR),
        'great-docs',
        'build',
        '--config',
        'docs-source/great-docs.yml',
    ]
    print(f'$ {" ".join(cmd)}  (cwd={UMAMI_DIR})')
    result = subprocess.run(cmd, cwd=UMAMI_DIR)
    if result.returncode != 0:
        return result.returncode

    if not SITE.is_dir():
        print(f'error: build output missing: {SITE}', file=sys.stderr)
        return 1

    # Refuse to publish a site that is missing its agent-facing files or guide pages.
    problems = verify_site(SITE)
    if problems:
        print('error: built site failed verification:', file=sys.stderr)
        for p in problems:
            print(f'  - {p}', file=sys.stderr)
        return 1
    print(f'Verified {len(REQUIRED_OUTPUTS)} required outputs, the skill copies, and the user guide in llms-full.txt')

    # Mirror _site/ -> docs/ as a full replace, so pages deleted between builds don't linger.
    print(f'llms.txt: added {append_user_guide(SITE)} user guide pages')

    if DEST.exists():
        shutil.rmtree(DEST)
    shutil.copytree(SITE, DEST)

    n_files = sum(1 for p in DEST.rglob('*') if p.is_file())
    print(f'\nMirrored {SITE.relative_to(REPO_ROOT)} -> {DEST.relative_to(REPO_ROOT)}/ ({n_files} files)')
    print('Publish with:  git add docs && git commit -m "docs: rebuild site" && git push')
    return 0


if __name__ == '__main__':
    raise SystemExit(main())

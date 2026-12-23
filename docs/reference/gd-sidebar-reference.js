/**
 * Shared sidebar for Great Docs
 *
 * A long reference sidebar is written once to a copy of this script instead
 * of into every page that shows it (see `share-sidebars.py`). Each of those
 * pages keeps Quarto's short sidebar and loads the script from inside it:
 *
 *   <script src="gd-sidebar-reference.js" data-page="reference/a.html"></script>
 *
 * The script runs while the page loads, before the scripts that read the
 * sidebar, and replaces the short sidebar with the full one as Quarto renders
 * it on the page: links rebased to the page, the page's own link marked as
 * current and the sections around it open.
 *
 * `share-sidebars.py` replaces the `GD_SHARED_SIDEBAR` placeholder with
 * `{"template": <the page the sidebar was rendered on>, "nav": <its HTML>}`.
 */
(function (sidebar) {
  "use strict";

  var UL_TAG = /<(\/?)ul(?:\s[^>]*)?>/g;
  var UL_COLLAPSED =
    '<ul id="([^"]+)" class="collapse list-unstyled sidebar-section depth\\d+ ">';

  function escapeRegExp(text) {
    return text.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
  }

  /** The prefix Quarto gives links on a page to reach the site root */
  function offset(page) {
    var depth = page.split("/").length - 1;
    return depth ? new Array(depth + 1).join("../") : "./";
  }

  /** Point the links of a sidebar taken from page `source` at page `target` */
  function rebase(nav, source, target) {
    var from = offset(source);
    var to = offset(target);
    if (from === to) return nav;
    return nav.replace(new RegExp('(\\s(?:href|src)=")' + escapeRegExp(from), "g"), "$1" + to);
  }

  /** Open a collapsed sidebar section, as Quarto does around the current page */
  function expand(nav, sectionId) {
    var id = escapeRegExp(sectionId);
    nav = nav.replace(
      new RegExp(
        '(<ul id="' + id + '" class="collapse list-unstyled sidebar-section depth\\d+ )">'
      ),
      '$1show">'
    );
    return nav.replace(
      new RegExp(
        '(class="[^"]*?) collapsed(" data-bs-toggle="collapse" data-bs-target="#' +
          id +
          '"\\s+role="navigation" aria-expanded=)"false"',
        "g"
      ),
      '$1$2"true"'
    );
  }

  /** The template's sidebar as Quarto renders it on `page` */
  function forPage(nav, template, page) {
    nav = rebase(nav, template, page);
    var prefix = offset(page);
    var targets = [prefix + page];
    if (/\/index\.html$/.test(page)) {
      targets.push(prefix + page.slice(0, -"index.html".length));
    }
    var link = new RegExp(
      '<a href="(?:' +
        targets.map(escapeRegExp).join("|") +
        ')" class="sidebar-item-text sidebar-link(?=")'
    ).exec(nav);
    if (link === null) return nav;
    var linkEnd = link.index + link[0].length;

    // The sections that hold the link, and the link's own section if it has one
    var openSections = [];
    var before = nav.slice(0, link.index);
    var tag;
    while ((tag = UL_TAG.exec(before)) !== null) {
      if (tag[1]) {
        openSections.pop();
      } else {
        openSections.push(tag[0]);
      }
    }
    var nextItem = nav.indexOf("<li", linkEnd);
    var own = new RegExp(UL_COLLAPSED).exec(
      nav.slice(linkEnd, nextItem === -1 ? nav.length : nextItem)
    );

    nav = nav.slice(0, linkEnd) + " active" + nav.slice(linkEnd);
    var collapsed = [];
    openSections.forEach(function (section) {
      var match = new RegExp("^" + UL_COLLAPSED).exec(section);
      if (match) collapsed.push(match[1]);
    });
    if (own) collapsed.push(own[1]);
    collapsed.forEach(function (sectionId) {
      nav = expand(nav, sectionId);
    });
    return nav;
  }

  var script = document.currentScript;
  var element = script && script.parentNode;
  if (!element || element.id !== "quarto-sidebar") return;
  element.innerHTML = forPage(sidebar.nav, sidebar.template, script.getAttribute("data-page"));
})({"template": "reference/gd-sidebar-reference.html", "nav": "\n    <div class=\"sidebar-menu-container\"> \n    <ul class=\"list-unstyled mt-1\">\n        <li class=\"sidebar-item\">\n  <div class=\"sidebar-item-container\"> \n  <a href=\"../reference/index.html\" class=\"sidebar-item-text sidebar-link\">\n <span class=\"menu-text\">API Index</span></a>\n  </div>\n</li>\n        <li class=\"sidebar-item sidebar-item-section\">\n      <div class=\"sidebar-item-container\"> \n            <button type=\"button\" class=\"sidebar-item-text sidebar-item-toggle sidebar-link text-start\" data-bs-toggle=\"collapse\" data-bs-target=\"#quarto-sidebar-section-1\" aria-controls=\"quarto-sidebar-section-1\" aria-expanded=\"true\">\n <span class=\"menu-text\" id=\"quarto-sidebar-section-1-label\">Configuration</span><i class=\"bi bi-chevron-right\" aria-hidden=\"true\"></i></button>\n      </div>\n      <ul id=\"quarto-sidebar-section-1\" aria-labelledby=\"quarto-sidebar-section-1-label\" class=\"collapse list-unstyled sidebar-section depth1 show\">  \n          <li class=\"sidebar-item\">\n  <div class=\"sidebar-item-container\"> \n  <a href=\"../reference/set_url_base.html\" class=\"sidebar-item-text sidebar-link\">\n <span class=\"menu-text\">set_url_base</span></a>\n  </div>\n</li>\n          <li class=\"sidebar-item\">\n  <div class=\"sidebar-item-container\"> \n  <a href=\"../reference/set_website_id.html\" class=\"sidebar-item-text sidebar-link\">\n <span class=\"menu-text\">set_website_id</span></a>\n  </div>\n</li>\n          <li class=\"sidebar-item\">\n  <div class=\"sidebar-item-container\"> \n  <a href=\"../reference/set_hostname.html\" class=\"sidebar-item-text sidebar-link\">\n <span class=\"menu-text\">set_hostname</span></a>\n  </div>\n</li>\n          <li class=\"sidebar-item\">\n  <div class=\"sidebar-item-container\"> \n  <a href=\"../reference/set_cloud_api_key.html\" class=\"sidebar-item-text sidebar-link\">\n <span class=\"menu-text\">set_cloud_api_key</span></a>\n  </div>\n</li>\n          <li class=\"sidebar-item\">\n  <div class=\"sidebar-item-container\"> \n  <a href=\"../reference/clear_cloud_api_key.html\" class=\"sidebar-item-text sidebar-link\">\n <span class=\"menu-text\">clear_cloud_api_key</span></a>\n  </div>\n</li>\n          <li class=\"sidebar-item\">\n  <div class=\"sidebar-item-container\"> \n  <a href=\"../reference/enable.html\" class=\"sidebar-item-text sidebar-link\">\n <span class=\"menu-text\">enable</span></a>\n  </div>\n</li>\n          <li class=\"sidebar-item\">\n  <div class=\"sidebar-item-container\"> \n  <a href=\"../reference/disable.html\" class=\"sidebar-item-text sidebar-link\">\n <span class=\"menu-text\">disable</span></a>\n  </div>\n</li>\n      </ul>\n  </li>\n        <li class=\"sidebar-item sidebar-item-section\">\n      <div class=\"sidebar-item-container\"> \n            <button type=\"button\" class=\"sidebar-item-text sidebar-item-toggle sidebar-link text-start\" data-bs-toggle=\"collapse\" data-bs-target=\"#quarto-sidebar-section-2\" aria-controls=\"quarto-sidebar-section-2\" aria-expanded=\"true\">\n <span class=\"menu-text\" id=\"quarto-sidebar-section-2-label\">Authentication</span><i class=\"bi bi-chevron-right\" aria-hidden=\"true\"></i></button>\n      </div>\n      <ul id=\"quarto-sidebar-section-2\" aria-labelledby=\"quarto-sidebar-section-2-label\" class=\"collapse list-unstyled sidebar-section depth1 show\">  \n          <li class=\"sidebar-item\">\n  <div class=\"sidebar-item-container\"> \n  <a href=\"../reference/login.html\" class=\"sidebar-item-text sidebar-link\">\n <span class=\"menu-text\">login</span></a>\n  </div>\n</li>\n          <li class=\"sidebar-item\">\n  <div class=\"sidebar-item-container\"> \n  <a href=\"../reference/login_async.html\" class=\"sidebar-item-text sidebar-link\">\n <span class=\"menu-text\">login_async</span></a>\n  </div>\n</li>\n          <li class=\"sidebar-item\">\n  <div class=\"sidebar-item-container\"> \n  <a href=\"../reference/is_logged_in.html\" class=\"sidebar-item-text sidebar-link\">\n <span class=\"menu-text\">is_logged_in</span></a>\n  </div>\n</li>\n          <li class=\"sidebar-item\">\n  <div class=\"sidebar-item-container\"> \n  <a href=\"../reference/verify_token.html\" class=\"sidebar-item-text sidebar-link\">\n <span class=\"menu-text\">verify_token</span></a>\n  </div>\n</li>\n          <li class=\"sidebar-item\">\n  <div class=\"sidebar-item-container\"> \n  <a href=\"../reference/verify_token_async.html\" class=\"sidebar-item-text sidebar-link\">\n <span class=\"menu-text\">verify_token_async</span></a>\n  </div>\n</li>\n      </ul>\n  </li>\n        <li class=\"sidebar-item sidebar-item-section\">\n      <div class=\"sidebar-item-container\"> \n            <button type=\"button\" class=\"sidebar-item-text sidebar-item-toggle sidebar-link text-start\" data-bs-toggle=\"collapse\" data-bs-target=\"#quarto-sidebar-section-3\" aria-controls=\"quarto-sidebar-section-3\" aria-expanded=\"true\">\n <span class=\"menu-text\" id=\"quarto-sidebar-section-3-label\">Sending events</span><i class=\"bi bi-chevron-right\" aria-hidden=\"true\"></i></button>\n      </div>\n      <ul id=\"quarto-sidebar-section-3\" aria-labelledby=\"quarto-sidebar-section-3-label\" class=\"collapse list-unstyled sidebar-section depth1 show\">  \n          <li class=\"sidebar-item\">\n  <div class=\"sidebar-item-container\"> \n  <a href=\"../reference/new_event.html\" class=\"sidebar-item-text sidebar-link\">\n <span class=\"menu-text\">new_event</span></a>\n  </div>\n</li>\n          <li class=\"sidebar-item\">\n  <div class=\"sidebar-item-container\"> \n  <a href=\"../reference/new_event_async.html\" class=\"sidebar-item-text sidebar-link\">\n <span class=\"menu-text\">new_event_async</span></a>\n  </div>\n</li>\n          <li class=\"sidebar-item\">\n  <div class=\"sidebar-item-container\"> \n  <a href=\"../reference/new_revenue_event.html\" class=\"sidebar-item-text sidebar-link\">\n <span class=\"menu-text\">new_revenue_event</span></a>\n  </div>\n</li>\n          <li class=\"sidebar-item\">\n  <div class=\"sidebar-item-container\"> \n  <a href=\"../reference/new_revenue_event_async.html\" class=\"sidebar-item-text sidebar-link\">\n <span class=\"menu-text\">new_revenue_event_async</span></a>\n  </div>\n</li>\n          <li class=\"sidebar-item\">\n  <div class=\"sidebar-item-container\"> \n  <a href=\"../reference/new_page_view.html\" class=\"sidebar-item-text sidebar-link\">\n <span class=\"menu-text\">new_page_view</span></a>\n  </div>\n</li>\n          <li class=\"sidebar-item\">\n  <div class=\"sidebar-item-container\"> \n  <a href=\"../reference/new_page_view_async.html\" class=\"sidebar-item-text sidebar-link\">\n <span class=\"menu-text\">new_page_view_async</span></a>\n  </div>\n</li>\n      </ul>\n  </li>\n        <li class=\"sidebar-item sidebar-item-section\">\n      <div class=\"sidebar-item-container\"> \n            <button type=\"button\" class=\"sidebar-item-text sidebar-item-toggle sidebar-link text-start\" data-bs-toggle=\"collapse\" data-bs-target=\"#quarto-sidebar-section-4\" aria-controls=\"quarto-sidebar-section-4\" aria-expanded=\"true\">\n <span class=\"menu-text\" id=\"quarto-sidebar-section-4-label\">Querying stats</span><i class=\"bi bi-chevron-right\" aria-hidden=\"true\"></i></button>\n      </div>\n      <ul id=\"quarto-sidebar-section-4\" aria-labelledby=\"quarto-sidebar-section-4-label\" class=\"collapse list-unstyled sidebar-section depth1 show\">  \n          <li class=\"sidebar-item\">\n  <div class=\"sidebar-item-container\"> \n  <a href=\"../reference/websites.html\" class=\"sidebar-item-text sidebar-link\">\n <span class=\"menu-text\">websites</span></a>\n  </div>\n</li>\n          <li class=\"sidebar-item\">\n  <div class=\"sidebar-item-container\"> \n  <a href=\"../reference/websites_async.html\" class=\"sidebar-item-text sidebar-link\">\n <span class=\"menu-text\">websites_async</span></a>\n  </div>\n</li>\n          <li class=\"sidebar-item\">\n  <div class=\"sidebar-item-container\"> \n  <a href=\"../reference/website_stats.html\" class=\"sidebar-item-text sidebar-link\">\n <span class=\"menu-text\">website_stats</span></a>\n  </div>\n</li>\n          <li class=\"sidebar-item\">\n  <div class=\"sidebar-item-container\"> \n  <a href=\"../reference/website_stats_async.html\" class=\"sidebar-item-text sidebar-link\">\n <span class=\"menu-text\">website_stats_async</span></a>\n  </div>\n</li>\n          <li class=\"sidebar-item\">\n  <div class=\"sidebar-item-container\"> \n  <a href=\"../reference/active_users.html\" class=\"sidebar-item-text sidebar-link\">\n <span class=\"menu-text\">active_users</span></a>\n  </div>\n</li>\n          <li class=\"sidebar-item\">\n  <div class=\"sidebar-item-container\"> \n  <a href=\"../reference/active_users_async.html\" class=\"sidebar-item-text sidebar-link\">\n <span class=\"menu-text\">active_users_async</span></a>\n  </div>\n</li>\n      </ul>\n  </li>\n        <li class=\"sidebar-item sidebar-item-section\">\n      <div class=\"sidebar-item-container\"> \n            <button type=\"button\" class=\"sidebar-item-text sidebar-item-toggle sidebar-link text-start\" data-bs-toggle=\"collapse\" data-bs-target=\"#quarto-sidebar-section-5\" aria-controls=\"quarto-sidebar-section-5\" aria-expanded=\"true\">\n <span class=\"menu-text\" id=\"quarto-sidebar-section-5-label\">Health</span><i class=\"bi bi-chevron-right\" aria-hidden=\"true\"></i></button>\n      </div>\n      <ul id=\"quarto-sidebar-section-5\" aria-labelledby=\"quarto-sidebar-section-5-label\" class=\"collapse list-unstyled sidebar-section depth1 show\">  \n          <li class=\"sidebar-item\">\n  <div class=\"sidebar-item-container\"> \n  <a href=\"../reference/heartbeat.html\" class=\"sidebar-item-text sidebar-link\">\n <span class=\"menu-text\">heartbeat</span></a>\n  </div>\n</li>\n          <li class=\"sidebar-item\">\n  <div class=\"sidebar-item-container\"> \n  <a href=\"../reference/heartbeat_async.html\" class=\"sidebar-item-text sidebar-link\">\n <span class=\"menu-text\">heartbeat_async</span></a>\n  </div>\n</li>\n      </ul>\n  </li>\n        <li class=\"sidebar-item sidebar-item-section\">\n      <div class=\"sidebar-item-container\"> \n            <button type=\"button\" class=\"sidebar-item-text sidebar-item-toggle sidebar-link text-start\" data-bs-toggle=\"collapse\" data-bs-target=\"#quarto-sidebar-section-6\" aria-controls=\"quarto-sidebar-section-6\" aria-expanded=\"true\">\n <span class=\"menu-text\" id=\"quarto-sidebar-section-6-label\">Response models</span><i class=\"bi bi-chevron-right\" aria-hidden=\"true\"></i></button>\n      </div>\n      <ul id=\"quarto-sidebar-section-6\" aria-labelledby=\"quarto-sidebar-section-6-label\" class=\"collapse list-unstyled sidebar-section depth1 show\">  \n          <li class=\"sidebar-item\">\n  <div class=\"sidebar-item-container\"> \n  <a href=\"../reference/models.WebsitesResponse.html\" class=\"sidebar-item-text sidebar-link\">\n <span class=\"menu-text\">models.WebsitesResponse</span></a>\n  </div>\n</li>\n          <li class=\"sidebar-item\">\n  <div class=\"sidebar-item-container\"> \n  <a href=\"../reference/models.Website.html\" class=\"sidebar-item-text sidebar-link\">\n <span class=\"menu-text\">models.Website</span></a>\n  </div>\n</li>\n          <li class=\"sidebar-item\">\n  <div class=\"sidebar-item-container\"> \n  <a href=\"../reference/models.WebsiteStats.html\" class=\"sidebar-item-text sidebar-link\">\n <span class=\"menu-text\">models.WebsiteStats</span></a>\n  </div>\n</li>\n          <li class=\"sidebar-item\">\n  <div class=\"sidebar-item-container\"> \n  <a href=\"../reference/models.WebsiteStatsCmp.html\" class=\"sidebar-item-text sidebar-link\">\n <span class=\"menu-text\">models.WebsiteStatsCmp</span></a>\n  </div>\n</li>\n          <li class=\"sidebar-item\">\n  <div class=\"sidebar-item-container\"> \n  <a href=\"../reference/models.LoginResponse.html\" class=\"sidebar-item-text sidebar-link\">\n <span class=\"menu-text\">models.LoginResponse</span></a>\n  </div>\n</li>\n          <li class=\"sidebar-item\">\n  <div class=\"sidebar-item-container\"> \n  <a href=\"../reference/models.User.html\" class=\"sidebar-item-text sidebar-link\">\n <span class=\"menu-text\">models.User</span></a>\n  </div>\n</li>\n          <li class=\"sidebar-item\">\n  <div class=\"sidebar-item-container\"> \n  <a href=\"../reference/models.WebsiteUser.html\" class=\"sidebar-item-text sidebar-link\">\n <span class=\"menu-text\">models.WebsiteUser</span></a>\n  </div>\n</li>\n      </ul>\n  </li>\n        <li class=\"sidebar-item sidebar-item-section\">\n      <div class=\"sidebar-item-container\"> \n            <button type=\"button\" class=\"sidebar-item-text sidebar-item-toggle sidebar-link text-start\" data-bs-toggle=\"collapse\" data-bs-target=\"#quarto-sidebar-section-7\" aria-controls=\"quarto-sidebar-section-7\" aria-expanded=\"true\">\n <span class=\"menu-text\" id=\"quarto-sidebar-section-7-label\">Errors</span><i class=\"bi bi-chevron-right\" aria-hidden=\"true\"></i></button>\n      </div>\n      <ul id=\"quarto-sidebar-section-7\" aria-labelledby=\"quarto-sidebar-section-7-label\" class=\"collapse list-unstyled sidebar-section depth1 show\">  \n          <li class=\"sidebar-item\">\n  <div class=\"sidebar-item-container\"> \n  <a href=\"../reference/errors.ValidationError.html\" class=\"sidebar-item-text sidebar-link\">\n <span class=\"menu-text\">errors.ValidationError</span></a>\n  </div>\n</li>\n          <li class=\"sidebar-item\">\n  <div class=\"sidebar-item-container\"> \n  <a href=\"../reference/errors.OperationNotAllowedError.html\" class=\"sidebar-item-text sidebar-link\">\n <span class=\"menu-text\">errors.OperationNotAllowedError</span></a>\n  </div>\n</li>\n      </ul>\n  </li>\n    </ul>\n    </div>\n"});

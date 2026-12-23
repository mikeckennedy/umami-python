# models.WebsiteUser

A minimal reference to the user who owns or created a website.

Usage

[Source](https://github.com/mikeckennedy/umami-python/blob/main/umami/umami/models/__init__.py#L66-L89)

``` python
models.WebsiteUser()
```

Appears as the user attribute (and, for team-website listings, the createUser attribute) of a Website returned by websites() / websites_async().

## Attributes

`username: str`  
The referenced user's login username.

`id: str`  
The referenced user's unique identifier.

## Example

``` python
import umami

for site in umami.websites():
    owner = site.user or site.createUser
    print(site.domain, owner.username if owner else None)
```

## Attributes

| Name | Description |
|----|----|
| [id](#umami.models.WebsiteUser.id) | The referenced user's unique identifier. |
| [username](#umami.models.WebsiteUser.username) | The referenced user's login username. |

### id

The referenced user's unique identifier.

`id: str = pydantic.Field(description="The referenced user's unique identifier.")`

### username

The referenced user's login username.

`username: str = pydantic.Field(description="The referenced user's login username.")`

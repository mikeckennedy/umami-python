# models.Website

A website registered in your Umami instance.

Usage

[Source](https://github.com/mikeckennedy/umami-python/blob/main/umami/umami/models/__init__.py#L92-L151)

``` python
models.Website()
```

Returned as the elements of the list from websites() / websites_async(). Many fields are optional or may be null depending on the endpoint and the website's configuration.

## Note

The personal websites listing populates user and userId. The team-website listing (GET /api/teams/:id/websites) instead populates createUser and leaves userId null.

## Attributes

`id: str`  
The website's unique identifier (use this as the website_id elsewhere).

`name: typing.Optional[str]`  
The display name of the website, if set.

`domain: str`  
The website's domain (e.g. 'talkpython.fm').

`shareId: typing.Any`  
The public share identifier, or null when sharing is disabled.

`resetAt: typing.Any`  
Timestamp of the last stats reset, or null.

`userId: typing.Optional[str]`  
The owning user's id; null for team-website listings.

`createdAt: str`  
ISO 8601 timestamp of when the website was created.

`updatedAt: str`  
ISO 8601 timestamp of the last update.

`deletedAt: typing.Any`  
Soft-delete timestamp, or null if not deleted.

`teamId: typing.Optional[str]`  
The owning team's id, if the website belongs to a team.

`user: typing.Optional[WebsiteUser]`  
The owning user, populated for personal website listings.

`createUser: typing.Optional[WebsiteUser]`  
The creating user, populated for team-website listings.

## Example

``` python
import umami

for site in umami.websites():
    print(site.id, site.name, site.domain)
```

## Attributes

| Name | Description |
|----|----|
| [createUser](#umami.models.Website.createUser) | The creating user, populated for team-website listings. |
| [createdAt](#umami.models.Website.createdAt) | ISO 8601 timestamp of when the website was created. |
| [deletedAt](#umami.models.Website.deletedAt) | Soft-delete timestamp, or null if not deleted. |
| [domain](#umami.models.Website.domain) | The website's domain (e.g. 'talkpython.fm'). |
| [id](#umami.models.Website.id) | The website's unique identifier (use this as the website_id elsewhere). |
| [name](#umami.models.Website.name) | The display name of the website, if set. |
| [resetAt](#umami.models.Website.resetAt) | Timestamp of the last stats reset, or null. |
| [shareId](#umami.models.Website.shareId) | The public share identifier, or null when sharing is disabled. |
| [teamId](#umami.models.Website.teamId) | The owning team's id, if the website belongs to a team. |
| [updatedAt](#umami.models.Website.updatedAt) | ISO 8601 timestamp of the last update. |
| [user](#umami.models.Website.user) | The owning user, populated for personal website listings. |
| [userId](#umami.models.Website.userId) | The owning user's id; null for team-website listings. |

### createUser

The creating user, populated for team-website listings.

`createUser: typing.Optional[WebsiteUser] = pydantic.Field(     default=None, description="The creating user, populated for team-website listings." )`

### createdAt

ISO 8601 timestamp of when the website was created.

`createdAt: str = pydantic.Field(description="ISO 8601 timestamp of when the website was created.")`

### deletedAt

Soft-delete timestamp, or null if not deleted.

`deletedAt: typing.Any = pydantic.Field(     default=None, description="Soft-delete timestamp, or null if not deleted." )`

### domain

The website's domain (e.g. 'talkpython.fm').

`domain: str = pydantic.Field(description="The website's domain (e.g. 'talkpython.fm').")`

### id

The website's unique identifier (use this as the website_id elsewhere).

`id: str = pydantic.Field(     description="The website's unique identifier (use this as the website_id elsewhere)." )`

### name

The display name of the website, if set.

`name: typing.Optional[str] = pydantic.Field(default=None, description="The display name of the website, if set.")`

### resetAt

Timestamp of the last stats reset, or null.

`resetAt: typing.Any = pydantic.Field(default=None, description="Timestamp of the last stats reset, or null.")`

### shareId

The public share identifier, or null when sharing is disabled.

`shareId: typing.Any = pydantic.Field(     default=None,     description="The public share identifier, or null when sharing is disabled.", )`

### teamId

The owning team's id, if the website belongs to a team.

`teamId: typing.Optional[str] = pydantic.Field(     default=None, description="The owning team's id, if the website belongs to a team." )`

### updatedAt

ISO 8601 timestamp of the last update.

`updatedAt: str = pydantic.Field(description="ISO 8601 timestamp of the last update.")`

### user

The owning user, populated for personal website listings.

`user: typing.Optional[WebsiteUser] = pydantic.Field(     default=None,     description="The owning user, populated for personal website listings.", )`

### userId

The owning user's id; null for team-website listings.

`userId: typing.Optional[str] = pydantic.Field(     default=None, description="The owning user's id; null for team-website listings." )`

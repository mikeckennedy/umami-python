# models.User

An authenticated Umami user account.

Usage

[Source](https://github.com/mikeckennedy/umami-python/blob/main/umami/umami/models/__init__.py#L6-L34)

``` python
models.User()
```

Returned as the user attribute of the LoginResponse from login() / login_async() (self-hosted/token mode). It is not returned directly by any public function.

## Attributes

`id: str`  
The user's unique identifier.

`username: str`  
The login username.

`role: str`  
The account role (e.g. 'admin', 'user').

`createdAt: str`  
ISO 8601 timestamp of when the account was created.

`isAdmin: bool`  
True if the account has administrator privileges.

## Example

``` python
import umami

login = umami.login('admin', 'super-secret')
print(login.user.username, login.user.isAdmin)
```

## Attributes

| Name | Description |
|----|----|
| [createdAt](#umami.models.User.createdAt) | ISO 8601 timestamp of when the account was created. |
| [id](#umami.models.User.id) | The user's unique identifier. |
| [isAdmin](#umami.models.User.isAdmin) | True if the account has administrator privileges. |
| [role](#umami.models.User.role) | The account role (e.g. 'admin', 'user'). |
| [username](#umami.models.User.username) | The login username. |

### createdAt

ISO 8601 timestamp of when the account was created.

`createdAt: str = pydantic.Field(description="ISO 8601 timestamp of when the account was created.")`

### id

The user's unique identifier.

`id: str = pydantic.Field(description="The user's unique identifier.")`

### isAdmin

True if the account has administrator privileges.

`isAdmin: bool = pydantic.Field(description="True if the account has administrator privileges.")`

### role

The account role (e.g. 'admin', 'user').

`role: str = pydantic.Field(description="The account role (e.g. 'admin', 'user').")`

### username

The login username.

`username: str = pydantic.Field(description="The login username.")`

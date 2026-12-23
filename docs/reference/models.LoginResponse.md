# models.LoginResponse

The result of authenticating against a self-hosted Umami instance.

Usage

[Source](https://github.com/mikeckennedy/umami-python/blob/main/umami/umami/models/__init__.py#L37-L63)

``` python
models.LoginResponse()
```

Returned by login() / login_async(). The SDK stores the token internally after a successful login, so you typically do not need to read it yourself. Not used in Umami Cloud mode (set_cloud_api_key()), where the API key is the credential.

## Attributes

`token: str`  
The bearer token used to authenticate subsequent data and management calls.

`user: User`  
The authenticated User account details.

## Example

``` python
import umami

login = umami.login('admin', 'super-secret')
print(login.user.username)  # the token is kept internally
```

## Attributes

| Name | Description |
|----|----|
| [token](#umami.models.LoginResponse.token) | The bearer token used to authenticate subsequent data and management calls. |
| [user](#umami.models.LoginResponse.user) | The authenticated User account details. |

### token

The bearer token used to authenticate subsequent data and management calls.

`token: str = pydantic.Field(     description="The bearer token used to authenticate subsequent data and management calls." )`

### user

The authenticated User account details.

`user: User = pydantic.Field(description="The authenticated User account details.")`

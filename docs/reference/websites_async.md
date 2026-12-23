# websites_async()

All the websites that are registered in your Umami instance.

Usage

[Source](https://github.com/mikeckennedy/umami-python/blob/main/umami/umami/impl/__init__.py#L427-L470)

``` python
websites_async()
```

Requires authentication: call login() (self-hosted) or set_cloud_api_key() (Umami Cloud) first. In self-hosted mode you must also have called set_url_base().

## Returns

`list[models.Website]`  
A list of models.Website models. Umami pages this endpoint; the

package requests every page and returns the complete list.

## Raises

`OperationNotAllowedError`  
If set_url_base() has not been called (and no Cloud API key is set), or if no credential is present (neither a login token nor a Cloud API key).

`httpx.HTTPStatusError`  
If the Umami API returns a non-2xx response.

## Example

``` python
import umami

umami.set_url_base('https://umami.example.com')
await umami.login_async(username, password)
for site in await umami.websites_async():
    print(site.name, site.domain)
```

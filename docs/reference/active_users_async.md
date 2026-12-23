# active_users_async()

Retrieves the number of currently-active visitors for a specific website.

Usage

[Source](https://github.com/mikeckennedy/umami-python/blob/main/umami/umami/impl/__init__.py#L1493-L1535)

``` python
active_users_async(website_id=None)
```

Requires authentication: call login() (self-hosted) or set_cloud_api_key() (Umami Cloud) first.

## Parameters

`website_id: Optional[str] = None`  
OPTIONAL: The value of your website_id in Umami (overrides the set_website_id() value).

## Returns

`int`  
The count of visitors currently active on the website.

## Raises

`OperationNotAllowedError`  
If set_url_base() has not been called (and no Cloud API key is set), or if no credential is present (neither a login token nor a Cloud API key).

`httpx.HTTPStatusError`  
If the Umami API returns a non-2xx response.

## Example

``` python
import umami

umami.set_url_base('https://umami.example.com')
await umami.login_async('admin', 'super-secret')
umami.set_website_id('978435e2-7ba1-4337-9860-ec31ece2db60')
count = await umami.active_users_async()
```

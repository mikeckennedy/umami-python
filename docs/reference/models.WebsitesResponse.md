# models.WebsitesResponse

The paged envelope returned by the Umami /api/websites endpoint.

Usage

[Source](https://github.com/mikeckennedy/umami-python/blob/main/umami/umami/models/__init__.py#L225-L263)

``` python
models.WebsitesResponse()
```

The SDK parses this internally; websites() / websites_async() unwrap it and return only the websites list, so you rarely interact with this model directly.

## Note

The websites field is populated from the API's data key (via a pydantic field alias). When constructing this model from raw API JSON, pass data=…, not websites=….

## Attributes

`websites: list[Website]`  
The list of Website records on this page (aliased from API 'data').

`count: int`  
The total number of websites across all pages.

`page: int`  
The current page number.

`pageSize: int`  
The number of records per page.

`orderBy: typing.Optional[str]`  
The field results are ordered by, if specified.

## Example

``` python
import umami

page = umami.models.WebsitesResponse(data=[], count=0, page=1, pageSize=10)
print(page.websites)  # []
```

## Attributes

| Name | Description |
|----|----|
| [count](#umami.models.WebsitesResponse.count) | The total number of websites across all pages. |
| [orderBy](#umami.models.WebsitesResponse.orderBy) | The field results are ordered by, if specified. |
| [page](#umami.models.WebsitesResponse.page) | The current page number. |
| [pageSize](#umami.models.WebsitesResponse.pageSize) | The number of records per page. |
| [websites](#umami.models.WebsitesResponse.websites) | The list of Website records on this page (aliased from API 'data'). |

### count

The total number of websites across all pages.

`count: int = pydantic.Field(description="The total number of websites across all pages.")`

### orderBy

The field results are ordered by, if specified.

`orderBy: typing.Optional[str] = pydantic.Field(     default=None, description="The field results are ordered by, if specified." )`

### page

The current page number.

`page: int = pydantic.Field(description="The current page number.")`

### pageSize

The number of records per page.

`pageSize: int = pydantic.Field(description="The number of records per page.")`

### websites

The list of Website records on this page (aliased from API 'data').

`websites: list[Website] = pydantic.Field(     alias="data",     description="The list of Website records on this page (aliased from API 'data').", )`

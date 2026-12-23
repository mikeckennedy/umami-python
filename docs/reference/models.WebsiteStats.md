# models.WebsiteStats

Aggregate traffic statistics for a website over a time range.

Usage

[Source](https://github.com/mikeckennedy/umami-python/blob/main/umami/umami/models/__init__.py#L186-L222)

``` python
models.WebsiteStats()
```

Returned by website_stats() / website_stats_async() for the requested start/end window and optional filters.

## Attributes

`pageviews: int`  
Total number of page views.

`visitors: int`  
Number of unique visitors.

`visits: int`  
Number of sessions.

`bounces: int`  
Number of single-page sessions.

`totaltime: int`  
Total engagement time in seconds.

`comparison: typing.Optional[WebsiteStatsCmp]`  
Prior-period totals as a WebsiteStatsCmp, or None when the API does not return a comparison block.

## Example

``` python
import umami

from datetime import datetime, timedelta

end = datetime.now()
stats = umami.website_stats(start_at=end - timedelta(days=7), end_at=end)
print(stats.pageviews, stats.visitors, stats.visits, stats.bounces)
```

## Attributes

| Name | Description |
|----|----|
| [bounces](#umami.models.WebsiteStats.bounces) | Number of single-page sessions. |
| [comparison](#umami.models.WebsiteStats.comparison) | Prior-period totals as a WebsiteStatsCmp, or None when the API returns no comparison block. |
| [pageviews](#umami.models.WebsiteStats.pageviews) | Total number of page views. |
| [totaltime](#umami.models.WebsiteStats.totaltime) | Total engagement time in seconds. |
| [visitors](#umami.models.WebsiteStats.visitors) | Number of unique visitors. |
| [visits](#umami.models.WebsiteStats.visits) | Number of sessions. |

### bounces

Number of single-page sessions.

`bounces: int = pydantic.Field(description="Number of single-page sessions.")`

### comparison

Prior-period totals as a WebsiteStatsCmp, or None when the API returns no comparison block.

`comparison: typing.Optional[WebsiteStatsCmp] = pydantic.Field(     default=None,     description="Prior-period totals as a WebsiteStatsCmp, or None when the API returns no comparison block.", )`

### pageviews

Total number of page views.

`pageviews: int = pydantic.Field(description="Total number of page views.")`

### totaltime

Total engagement time in seconds.

`totaltime: int = pydantic.Field(description="Total engagement time in seconds.")`

### visitors

Number of unique visitors.

`visitors: int = pydantic.Field(description="Number of unique visitors.")`

### visits

Number of sessions.

`visits: int = pydantic.Field(description="Number of sessions.")`

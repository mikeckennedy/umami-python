# models.WebsiteStatsCmp

Prior-period comparison totals for a website's statistics.

Usage

[Source](https://github.com/mikeckennedy/umami-python/blob/main/umami/umami/models/__init__.py#L154-L183)

``` python
models.WebsiteStatsCmp()
```

Appears as the optional comparison attribute of WebsiteStats (returned by website_stats() / website_stats_async()), holding the same totals for the preceding period so they can be compared against the current period.

## Attributes

`pageviews: int`  
Number of page views in the comparison period.

`visitors: int`  
Number of unique visitors in the comparison period.

`visits: int`  
Number of sessions in the comparison period.

`bounces: int`  
Number of single-page sessions in the comparison period.

`totaltime: int`  
Total engagement time in seconds for the comparison period.

## Example

``` python
import umami

stats = umami.website_stats(start_at=start, end_at=end)
if stats.comparison:
    print(stats.visitors - stats.comparison.visitors)  # change vs prior period
```

## Attributes

| Name | Description |
|----|----|
| [bounces](#umami.models.WebsiteStatsCmp.bounces) | Number of single-page sessions in the comparison period. |
| [pageviews](#umami.models.WebsiteStatsCmp.pageviews) | Number of page views in the comparison period. |
| [totaltime](#umami.models.WebsiteStatsCmp.totaltime) | Total engagement time in seconds for the comparison period. |
| [visitors](#umami.models.WebsiteStatsCmp.visitors) | Number of unique visitors in the comparison period. |
| [visits](#umami.models.WebsiteStatsCmp.visits) | Number of sessions in the comparison period. |

### bounces

Number of single-page sessions in the comparison period.

`bounces: int = pydantic.Field(description="Number of single-page sessions in the comparison period.")`

### pageviews

Number of page views in the comparison period.

`pageviews: int = pydantic.Field(description="Number of page views in the comparison period.")`

### totaltime

Total engagement time in seconds for the comparison period.

`totaltime: int = pydantic.Field(     description="Total engagement time in seconds for the comparison period." )`

### visitors

Number of unique visitors in the comparison period.

`visitors: int = pydantic.Field(description="Number of unique visitors in the comparison period.")`

### visits

Number of sessions in the comparison period.

`visits: int = pydantic.Field(description="Number of sessions in the comparison period.")`

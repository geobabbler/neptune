# Neptune Feed Aggregator

This project aggregates and processes RSS/Atom feeds listed in an OPML file and generates an aggregated HTML page and an RSS feed.

## Project Structure
- `cache/`: Stores cached feeds in XML format.
- `output/`: Stores the generated HTML and RSS files.
- `feeds.opml`: OPML file with feed URLs..

## To Run
1. Navigate to the project directory:
```
cd neptune
```

2. Install all dependencies:
```
npm install
```

3. Start the server:
```
npm run go
```

By default the app listens on port 8080. Access the aggregated results at:
- HTML view: [http://localhost:8080/view](http://localhost:8080/view)
- Aggregated RSS: [http://localhost:8080/feed](http://localhost:8080/feed)
- Sources directory: [http://localhost:8080/list](http://localhost:8080/list)

The sources directory uses each OPML entry's `htmlUrl` for the publication link
and keeps its `xmlUrl` as a separate RSS link. Optional `category` values are
`blog`, `vendor`, `news`, `newsletter`, `jobs`, `podcast`, and `video`. Use
`language` for a verified language tag if the feed does not declare the right
one, and `logoUrl` for a confirmed logo. The logo is separate from the
`defaultImageUrl` used as article artwork.

Posting activity is based on publication dates seen during aggregation in the
preceding 90 days. Sources without enough metadata to make an observation are
left unlabeled.

For MCP (Model Context Protocol) clients, the HTTP endpoint is:
- MCP endpoint: [http://localhost:8080/mcp](http://localhost:8080/mcp)
- MCP info: [http://localhost:8080/mcp/info](http://localhost:8080/mcp/info)

The legacy MCP HTTP+SSE endpoints (`/sse` and `/messages`) are deprecated as of
November 16, 2026 and remain available through February 14, 2027 (90 days).
Starting February 15, 2027 at 00:00 UTC, both endpoints automatically return
HTTP `410 Gone` with migration guidance. Migrate to Streamable HTTP at `/mcp`.
Until retirement, legacy responses include a deprecation warning.

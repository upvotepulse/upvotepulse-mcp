# upvotepulse-mcp

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-upvotepulse-upvotepulse-mcp-a2d46f7c/badge.svg)](https://www.tensorblock.co/mcp/servers/github-upvotepulse-upvotepulse-mcp-a2d46f7c)

Hosted Streamable HTTP MCP proxy, stdio CLI, and Agent Skills for [UpvotePulse](https://upvotepulse.com/) — strictly read-only Reddit public posts, nested comments, keyword search, author snapshots, and saved monitor events.

## Hosted Streamable HTTP (Recommended)

Endpoint: `https://upvotepulse.com/mcp` (`io.github.upvotepulse/upvotepulse-mcp` · `com.upvotepulse/mcp`)

`initialize` and `tools/list` work unauthenticated; tool invocations require `UPVOTEPULSE_API_KEY` (`Authorization: Bearer up_...`).

### Cursor / Windsurf

```json
{
  "mcpServers": {
    "upvotepulse": {
      "url": "https://upvotepulse.com/mcp",
      "headers": {
        "Authorization": "Bearer ${env:UPVOTEPULSE_API_KEY}"
      }
    }
  }
}
```

### Claude Code

```bash
claude mcp add --transport http upvotepulse https://upvotepulse.com/mcp \
  --header "Authorization: Bearer ${UPVOTEPULSE_API_KEY}"
```

## Seven Read-Only Tools

- `get_subreddit_posts` — `GET /v1/reddit/subreddit/posts`
- `get_post` — `GET /v1/reddit/post`
- `get_post_comments` — `GET /v1/reddit/post/comments`
- `search_reddit_posts` — `GET /v1/reddit/search`
- `get_user_overview` — `GET /v1/reddit/user/overview`
- `get_user_posts` — `GET /v1/reddit/user/posts`
- `list_monitor_events` — `GET /v1/reddit/monitors/events` (Signal or Desk monitor plan)

## Agent Skills

Install focused `SKILL.md` modules (`reddit-rss-migration`, `reddit-thread-research`):

```bash
npx skills add upvotepulse/upvotepulse-mcp
```

## Links

- MCP Setup Guide: <https://upvotepulse.com/mcp/>
- API Docs: <https://upvotepulse.com/docs/>
- OpenAPI 3.1: <https://upvotepulse.com/openapi.json>
- Server Card: <https://upvotepulse.com/.well-known/mcp/server-card.json>

UpvotePulse is an independent read-only data service unaffiliated with Reddit, Inc.

## License

MIT

---
name: reddit-rss-migration
description: Migrate retired Reddit .rss and legacy .json polling URLs to UpvotePulse read-only REST endpoints, private Atom 1.0 feeds, signed webhooks, or Streamable HTTP MCP tools.
version: 0.1.0
---

# Reddit RSS Migration Skill (`upvotepulse-mcp@0.1.0`)

Use this skill when converting broken Reddit `.rss` feeds (retired November 13, 2026) or legacy `.json` polling loops ahead of the March 2027 public Data API cutoff.

## Credential & Data Flow Disclosure

- **Destination**: All requests go solely to `https://upvotepulse.com` (REST API `/v1/reddit/*` and hosted Streamable HTTP MCP `/mcp`).
- **API Key**: Read-only tool calls send `Authorization: Bearer $UPVOTEPULSE_API_KEY` from your environment. Never log, echo, or commit plaintext API keys.
- **Discovery**: `initialize` and `tools/list` on `https://upvotepulse.com/mcp` succeed unauthenticated; credit-metered tool calls require `UPVOTEPULSE_API_KEY` (`mcp:invoke` + `reddit:read` scopes).
- **Non-affiliation**: UpvotePulse is an independent read-only data service unaffiliated with Reddit, Inc.

## URL Mapping

| Legacy URL | REST Endpoint | MCP Tool |
| --- | --- | --- |
| `/r/{sub}/{sort}.rss` or `.json` | `GET /v1/reddit/subreddit/posts` | `get_subreddit_posts` |
| `/r/{sub}/search.rss?q=...` | `GET /v1/reddit/search` | `search_reddit_posts` |
| `/r/{sub}/comments/{id}.json` | `GET /v1/reddit/post` | `get_post` |
| `/r/{sub}/comments/{id}.rss` | `GET /v1/reddit/post/comments` | `get_post_comments` |
| `/user/{name}/about.json` | `GET /v1/reddit/user/overview` | `get_user_overview` |
| `/user/{name}/submitted.rss` | `GET /v1/reddit/user/posts` | `get_user_posts` |
| Continuous alerts | `GET /v1/reddit/monitors/events` | `list_monitor_events` |

## Budget Safety

Check `GET /v1/account` or confirm the user's credit budget before running paginated loops or multi-subreddit scans. Warm-cache hits receive an exact 50% discount; `4xx`/`5xx`/`202` errors and verified empty results cost 0 credits.

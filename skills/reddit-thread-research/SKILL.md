---
name: reddit-thread-research
description: Research public Reddit brand mentions, product discussions, nested comment trees, and author snapshots using the UpvotePulse read-only MCP tools.
version: 0.1.0
---

# Reddit Thread Research Skill (`upvotepulse-mcp@0.1.0`)

Use this skill to search public Reddit discussions, read full nested comment trees, and inspect author metadata snapshots via `https://upvotepulse.com/mcp`.

## Credential & Data Flow Disclosure

- **Destination**: All MCP calls target `https://upvotepulse.com/mcp` over HTTPS.
- **API Key**: Requires `UPVOTEPULSE_API_KEY` (`Authorization: Bearer ...`) with `mcp:invoke` and `reddit:read` scopes (plus an active Signal or Desk monitor plan for `list_monitor_events`). Never print or persist API keys in prompts or logs.
- **Read-Only Scope**: Public Reddit data only. Vote manipulation, posting, commenting, messaging, and private subreddit access are permanently out of scope.
- **Non-affiliation**: UpvotePulse is an independent read-only data service unaffiliated with Reddit, Inc.

## Recommended Workflow

1. Call `search_reddit_posts` (`q`, optional `subreddit`, `sort: "new" | "relevance" | "top"`, `limit <= 25`) or `get_subreddit_posts` to discover candidate threads.
2. Confirm scope with the user before expanding into many comment trees (`get_post_comments` costs `400`–`450` credits cold, `50%` off warm cache).
3. Fetch full post bodies with `get_post` (`id` or `url`) and nested discussions with `get_post_comments` (`id`, `depth: 1..8`, `limit: 1..100`).
4. Summarize findings with direct Reddit permalinks and observed UTC timestamps.

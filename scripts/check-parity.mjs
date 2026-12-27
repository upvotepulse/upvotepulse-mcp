import assert from 'node:assert/strict'

const EXPECTED_TOOLS = [
  'get_subreddit_posts',
  'get_post',
  'get_post_comments',
  'search_reddit_posts',
  'get_user_overview',
  'get_user_posts',
  'list_monitor_events',
].sort()

const cardResp = await fetch('https://upvotepulse.com/.well-known/mcp/server-card.json')
assert.equal(cardResp.status, 200, 'server-card.json must return HTTP 200')
const card = await cardResp.json()
assert.equal(card.status, 'active', 'server-card status must be active')
const cardTools = (card.tools ?? []).map((t) => t.name).sort()
assert.deepEqual(cardTools, EXPECTED_TOOLS, 'server-card tool names mismatch')

const mcpResp = await fetch('https://upvotepulse.com/mcp', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json, text/event-stream',
  },
  body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/list', params: {} }),
})
assert.equal(mcpResp.status, 200, 'MCP tools/list must return HTTP 200')
const raw = await mcpResp.text()
const jsonLine = raw.includes('data:')
  ? raw
      .split(/\r?\n/)
      .filter((l) => l.startsWith('data:'))
      .map((l) => l.slice(5).trim())
      .filter(Boolean)
      .pop()
  : raw
const body = JSON.parse(jsonLine)
const liveTools = (body.result?.tools ?? []).map((t) => t.name).sort()
assert.deepEqual(liveTools, EXPECTED_TOOLS, 'live /mcp tool names mismatch')

console.log(`PASS: ${liveTools.length} tools verified across server-card.json and live /mcp`)

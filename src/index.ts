export const DEFAULT_MCP_ENDPOINT = 'https://upvotepulse.com/mcp'

export const EXPECTED_MCP_TOOLS = [
  'get_subreddit_posts',
  'get_post',
  'get_post_comments',
  'search_reddit_posts',
  'get_user_overview',
  'get_user_posts',
  'list_monitor_events',
] as const

export type McpToolName = (typeof EXPECTED_MCP_TOOLS)[number]

export interface ProxyOptions {
  endpoint?: string
  apiKey?: string
}

export async function forwardJsonRpc(
  payload: unknown,
  options: ProxyOptions = {},
): Promise<string | null> {
  const endpoint = (options.endpoint ?? DEFAULT_MCP_ENDPOINT).trim()
  const apiKey = options.apiKey?.trim()
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    Accept: 'application/json, text/event-stream',
  }
  if (apiKey) {
    headers.Authorization = `Bearer ${apiKey}`
  }

  const resp = await fetch(endpoint, {
    method: 'POST',
    headers,
    body: JSON.stringify(payload),
  })

  if (resp.status === 202 || resp.status === 204) {
    return null
  }

  const contentType = resp.headers.get('content-type') ?? ''
  const raw = await resp.text()
  if (!raw.trim()) return null

  if (contentType.includes('text/event-stream')) {
    const dataLines = raw
      .split(/\r?\n/)
      .filter((line) => line.startsWith('data:'))
      .map((line) => line.slice(5).trim())
      .filter(Boolean)
    return dataLines.length > 0 ? dataLines[dataLines.length - 1]! : null
  }
  return raw.trim()
}

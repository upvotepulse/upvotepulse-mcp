#!/usr/bin/env node
import readline from 'node:readline'

import { DEFAULT_MCP_ENDPOINT, forwardJsonRpc } from '../index.js'

const endpoint = process.env.UPVOTEPULSE_MCP_URL ?? DEFAULT_MCP_ENDPOINT
const apiKey = process.env.UPVOTEPULSE_API_KEY

const rl = readline.createInterface({
  input: process.stdin,
  crlfDelay: Infinity,
})

rl.on('line', async (line) => {
  const trimmed = line.trim()
  if (!trimmed) return

  let parsed: Record<string, unknown>
  try {
    parsed = JSON.parse(trimmed) as Record<string, unknown>
  } catch {
    process.stdout.write(
      `${JSON.stringify({
        jsonrpc: '2.0',
        id: null,
        error: { code: -32700, message: 'Parse error' },
      })}\n`,
    )
    return
  }

  try {
    const reply = await forwardJsonRpc(parsed, { endpoint, apiKey })
    if (reply !== null) {
      process.stdout.write(`${reply}\n`)
    }
  } catch (err) {
    if ('id' in parsed && parsed.id !== undefined) {
      process.stdout.write(
        `${JSON.stringify({
          jsonrpc: '2.0',
          id: parsed.id,
          error: {
            code: -32603,
            message: err instanceof Error ? err.message : 'Proxy transport error',
          },
        })}\n`,
      )
    }
  }
})

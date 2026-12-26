import assert from 'node:assert/strict'
import test from 'node:test'
import { create } from '../packages/lx-usage-sources/src/feature.js'
import { stream, inspect, t, u, a } from './support/events.js'
const check = inspect(create)
test('accounts for reply and compaction sources while keeping missing calls distinct', async () => {
  const [en, zh] = await check([
    a(1, 'PRIVATE', {
      usage: { inputTokens: 20, outputTokens: 7, cacheReadTokens: 13, reasoningTokens: 5 },
    }),
    a(2, 'PRIVATE'),
    ['compaction/summary', { usage: { inputTokens: 80, outputTokens: 0 } }],
    ['session/title-llm-request', { system: 'PRIVATE' }],
    ['web/deepseek-search-llm-request', { endpoint: 'PRIVATE' }],
  ])
  assert.match(en, /Known · 113 in · 7 out/)
  assert.match(en, /Replies · 33 in · 7 out · missing 1/)
  assert.match(en, /Compaction · 80 in · 0 out/)
  assert.match(zh, /缺用量 3/)
  assert.match(zh, /标题/)
})
test('zero is known and malformed telemetry does not erase known rows', async () => {
  assert.match(
    (await check([a(1, '', { usage: { inputTokens: 0, outputTokens: 0 } })]))[0],
    /Known · 0 in · 0 out/,
  )
  assert.match((await check([a(1, '', { usage: { outputTokens: -1 } })]))[1], /没有可用的用量/)
})

test('the DSH input buckets are disjoint, optional fields stay unknown, provider totals resolve the aggregate', async () => {
  const [en, zh] = await check([
    a(1, '', {
      usage: {
        inputTokens: 10,
        cacheReadTokens: 90,
        cacheWriteTokens: 20,
        outputTokens: 17,
        reasoningTokens: 5,
        totalTokens: 137,
      },
    }),
    a(1, '', { usage: { inputTokens: 10, cacheReadTokens: 60, outputTokens: 5, totalTokens: 105 } }),
    a(1, '', { usage: { inputTokens: 10, outputTokens: 5 } }),
  ])
  assert.match(en, /Known · 230 in · 27 out/)
  assert.match(en, /Cache reads 150 · writes 20/)
  assert.match(zh, /明细不全 2/)
  const [bad] = await check([
    a(1, '', { usage: { inputTokens: 10, cacheReadTokens: 30, outputTokens: 1, totalTokens: 15 } }),
  ])
  assert.match(bad, /No usable/)
  const [attempt] = await check([
    [
      'assistant/attempt',
      {
        stream: [
          {
            type: 'chunk',
            time: 5,
            chunk: {
              type: 'usage',
              usage: { inputTokens: 5, cacheReadTokens: 9, cacheWriteTokens: 1, outputTokens: 1 },
            },
          },
        ],
      },
    ],
  ])
  assert.match(attempt, /15 in · 1 out/)
})

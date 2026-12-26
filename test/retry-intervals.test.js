import assert from 'node:assert/strict'
import test from 'node:test'
import { create } from '../packages/lx-retry-intervals/src/feature.js'
import { stream, inspect, t, u, a } from './support/events.js'
const check = inspect(create)
const plan = (retryId, delayMs, time, step = 1) => [
  'llm/retry',
  { retryId, turn: 1, step, retry: 1, delayMs, mode: 'normal', failure: { message: 'PRIVATE' } },
  time,
]
const began = (retryId, time, step = 1) => [
  'llm/retry-started',
  { retryId, turn: 1, step, retry: 1 },
  time,
]
test('correlates plans with actual starts and preserves unfinished plans separately', async () => {
  const [en, zh] = await check([
    plan('a', 90, 0),
    plan('b', 50, 10, 2),
    began('b', 73, 2),
    began('a', 92),
    plan('c', 24, 100),
  ])
  assert.match(en, /2 paired · 140 ms planned · 155 ms observed/)
  assert.match(en, /no start 1/i)
  assert.match(zh, /差值 \+13 ms/)
})
test('same retry number at a different step cannot complete a plan', async () => {
  const [en] = await check([began('x', 0), plan('b', 10, 4), began('b', 8, 2)])
  assert.match(en, /invalid 1/i)
  assert.match(en, /no plan 1/i)
})

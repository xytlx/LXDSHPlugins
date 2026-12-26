import assert from 'node:assert/strict'
import test from 'node:test'
import { create } from '../packages/lx-approval-span/src/feature.js'
import { stream, inspect, t, u, a } from './support/events.js'
const check = inspect(create)
const ask = (id, time, toolName = 'read') => [
  'approval/asked',
  { id, toolName, reason: 'PRIVATE' },
  time,
]
const end = (id, time) => ['approval/decided', { id, outcome: 'approved' }, time]
test('pairs by ID, counts overlap once and keeps open/unmatched outside totals', async () => {
  const [en, zh] = await check([
    end('bad', 0),
    ask('a', 10),
    ask('b', 50, 'copy'),
    end('a', 90),
    ask('c', 95),
    end('b', 110),
  ])
  assert.match(en, /100 ms unique/)
  assert.match(en, /140 ms summed/)
  assert.match(en, /read · 1 · 80 ms/)
  assert.match(zh, /未见决定 1 · 缺请求 1/)
})
test('reversed times and duplicate requests are not negative durations', async () => {
  const [en] = await check([ask('a', 100), end('a', 50), ask('b', 200), ask('b', 300), end('b', 700)])
  assert.match(en, /invalid 2/i)
  assert.doesNotMatch(en, /-50 ms|400 ms/)
})

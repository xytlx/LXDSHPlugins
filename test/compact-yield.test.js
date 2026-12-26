import assert from 'node:assert/strict'
import test from 'node:test'
import { create } from '../packages/lx-compact-yield/src/feature.js'
import { stream, inspect, t, u, a } from './support/events.js'
const check = inspect(create)
const start = (compactionId, ms) => ['compaction/start', { compactionId }, ms]
const end = (compactionId, ms, error) => ['compaction/end', { compactionId, error }, ms]
const sum = (compactionId, ids, tokens) => [
  'compaction/summary',
  {
    compactionId,
    shadowedSeqs: ids,
    shadowedTokenCount: tokens,
    shadowedRange: { start: ids[0], end: ids.at(-1) },
    summary: [t('PRIVATE')],
  },
]
test('pairs by id and counts true repeated membership even for nonmonotonic spans', async () => {
  const [en, zh] = await check([
    start('a', 0),
    sum('a', [3, 1], 230),
    end('a', 42),
    start('b', 50),
    sum('b', [3, 1, 5], 240),
    end('b', 97, 'PRIVATE'),
    start('c', 98),
  ])
  assert.match(en, /1 complete · 1 failed · 1 open/)
  assert.match(en, /42 ms · 230 estimated/)
  assert.match(en, /2 repeated/)
  assert.match(zh, /压缩失败/)
})
test('end-only and no summary are not a successful summary', async () => {
  const [en] = await check([end('x', 2), start('a', 4), end('a', 6)])
  assert.match(en, /missing start/i)
  assert.match(en, /no summary/i)
})

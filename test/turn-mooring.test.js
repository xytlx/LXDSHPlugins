import assert from 'node:assert/strict'
import test from 'node:test'
import { create } from '../packages/lx-turn-mooring/src/feature.js'
import { stream, inspect, t, u, a } from './support/events.js'
const check = inspect(create)
const start = (turn) => ['turn/start', { turn }]
const end = (turn, kind = 'completed') => ['turn/end', { turn, reason: { kind } }]
test('separates visible replies, interrupted, tool/inference-only and missing end evidence', async () => {
  const [en, zh] = await check([
    start(1),
    a(1, 'PRIVATE'),
    end(1),
    start(2),
    a(2, [{ type: 'reasoning', text: 'PRIVATE' }]),
    ['tool/call', { turn: 2, name: 'read' }],
    end(2),
    start(3),
    a(3, 'PRIVATE'),
    end(3, 'aborted'),
    start(4),
  ])
  assert.match(en, /T1 · completed · text/)
  assert.match(en, /T2 · completed · no text · 1 tool/)
  assert.match(en, /T3 · aborted · text/)
  assert.match(en, /T4 · no end/)
  assert.match(zh, /T2 · 完成 · 无可见文字/)
  assert.match(zh, /未见结尾/)
})
test('excludes inherited events, bounds history, labels gaps and handles cancellation', async () => {
  const [en] = await check(stream([start(7), end(7), start(8), end(8)], 2))
  assert.doesNotMatch(en, /T7/)
  assert.match(en, /T8/)
  const long = Array(5000).fill(['noise', {}])
  long[0] = start(9)
  long[4999] = end(9)
  assert.match((await check(long))[0], /start outside|no start/)
  assert.match((await check(long))[1], /最近|仅检查/)
  assert.match((await check([]))[0], /No turn/)
  await assert.rejects(check([start(7)], '', { signal: AbortSignal.abort() }), { name: 'AbortError' })
  await assert.rejects(
    check({ seq: 4, readEvents: async () => [], isOwnSeq: () => true }),
    (e) => !!e.copy,
  )
})

import assert from 'node:assert/strict'
import test from 'node:test'
import { create } from '../packages/lx-cache-turnpoints/src/feature.js'
import { stream, inspect, t, u, a } from './support/events.js'
const check = inspect(create)
const step = (turn, cacheReadTokens, model = 'm', inputTokens = 100) => {
  const event = a(turn, 'PRIVATE', {
    usage: {
      inputTokens: inputTokens - (cacheReadTokens || 0),
      outputTokens: 11,
      cacheReadTokens,
      cacheWriteTokens: 0,
    },
  })
  event[1].message.source.model = model
  return event
}
test('calculates a percentage-point drop between comparable adjacent requests only', async () => {
  const [en, zh] = await check([step(1, 88), step(2, 60), step(3, 0), step(4, 100, 'n')])
  assert.match(en, /60\.0 pp/)
  assert.match(en, /T2 @1 → T3 @2/)
  assert.match(zh, /60.0% → 0.0%/)
})
test('missing read counters, zero input or changed route interrupt comparison', async () => {
  for (const data of [
    [step(1, 100), step(2, 0, 'n')],
    [step(1, 50), step(2, undefined), step(3, 0)],
    [step(1, 70), step(2, 80, 'm', 0), step(3, 0)],
  ]) {
    assert.match((await check(data))[0], /No comparable pair/)
  }
  assert.match((await check([step(1, 0), step(2, 60)]))[0], /No drop/)
})

test('cache reads can exceed uncached input and writes belong in the denominator', async () => {
  const q = (usage) => a(2, '', { usage: { outputTokens: 30, ...usage } })
  const [en] = await check([
    q({ inputTokens: 1, cacheReadTokens: 80, cacheWriteTokens: 19 }),
    q({ inputTokens: 0, cacheReadTokens: 10, cacheWriteTokens: 90 }),
  ])
  assert.match(en, /80.0% → 10.0%/)
  assert.match(
    (
      await check([
        q({ inputTokens: 5, cacheReadTokens: 10, totalTokens: 80 }),
        q({ inputTokens: 30, cacheReadTokens: 30, totalTokens: 90 }),
      ])
    )[0],
    /No drop/,
  )
  assert.match(
    (
      await check([
        q({ inputTokens: 10, cacheReadTokens: 100 }),
        q({ inputTokens: 10, cacheReadTokens: 0 }),
      ])
    )[0],
    /No comparable pair/,
  )
})

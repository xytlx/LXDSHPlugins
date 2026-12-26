import test from 'node:test'
import assert from 'node:assert/strict'
import { create } from '../packages/lx-context-allotment/src/feature.js'
import { run, text, io } from '../tooling/fixture-files.js'

test('aggregate by event type and separate unassigned pressure without retaining content', async () => {
  const types = [
    'system/message',
    'user/message',
    'assistant/message',
    'tool/result',
    'tool/result',
    'future/type',
  ]
  const session = {
    eventAt: (seq) => ({
      type: types[seq],
      get data() {
        assert.fail('no event content')
      },
    }),
  }
  const measurement = {
    totalTokens: 420,
    surfaceTokens: 310,
    nodes: [10, 60, 35, 90, 105, 10].map((tokens, seq) => ({ tokens, seq })),
    baseline: { kind: 'usage' },
  }
  const check = create({
    ctx: {
      get: (name) =>
        name === 'tokenMeter'
          ? {
              measure: (s) => {
                assert.equal(s, session)
                return measurement
              },
            }
          : undefined,
    },
  })
  const s = text(await check({ agent: { session } }))
  assert.match(s, /420 tokens/)
  assert.match(s, /Tool results.*195.*2 nodes/)
  assert.match(s, /Unassigned.*110/)
  assert.match(s, /Other.*10/)
  assert.match(s, /estimate/i)
})
test('empty and missing meters, node drift and invalid totals', async () => {
  const read = async (measurement) =>
    text(
      await create({ ctx: { get: () => (measurement ? { measure: () => measurement } : undefined) } })({
        agent: { session: {} },
      }),
    )
  assert.match(await read(), /unavailable/i)
  assert.match(await read({ totalTokens: 0, surfaceTokens: 0, nodes: [] }), /No measured/)
  assert.match(
    await read({ totalTokens: 10, surfaceTokens: 90, nodes: [{ seq: 0, tokens: 90 }] }),
    /mismatch/i,
  )
  assert.match(await read({ totalTokens: -1, nodes: [] }), /unavailable/i)
})

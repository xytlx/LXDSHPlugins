import assert from 'node:assert/strict'
import test from 'node:test'
import { create } from '../packages/lx-output-margin/src/feature.js'
import { run } from './support/live.js'
const check = run(create)
const meter = (totalTokens) => ({
  get: (k) => (k === 'tokenMeter' ? { measure: () => ({ totalTokens }) } : null),
})
const route = { provider: 'p', model: 'm' }
const live = {
  model: { current: () => route },
  session: {
    requestContext: () => ({ ...route, contextWindow: 8000 }),
    requestHeader: () => ({ config: { ...route, maxTokens: 2000 } }),
  },
}
test('computes independent window and output shortfalls with manual or matched route inputs', async () => {
  const [en, zh] = await check('3000', meter(6500), live)
  assert.match(en, /1500 tokens available/)
  assert.match(en, /Free 1500/)
  assert.match(zh, /上限还差 1000/)
  const [manual] = await check('3000 | 10000 | 5000', meter(4800), live)
  assert.match(manual, /5000 tokens available/)
  assert.match(manual, /manual/i)
})
test('unmeasured context or a switched route is not a zero estimate', async () => {
  assert.match(
    (
      await check('500', meter(10), {
        ...live,
        model: { current: () => ({ provider: 'q', model: 'm' }) },
      })
    )[0],
    /window unavailable/i,
  )
  assert.match((await check('500 | 1000 | 800', {}, live))[1], /无法估算/)
  for (const arg of ['0', '8 | -1', '2.2', 'Infinity', '8 | | 2'])
    await assert.rejects(check(arg, meter(0), live), (e) => !!e.copy)
})

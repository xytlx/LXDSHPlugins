import test from 'node:test'
import assert from 'node:assert/strict'
import { create } from '../packages/lx-reasoning-share/src/feature.js'
import { run } from './support/live.js'
const check = run(create)
import { samples } from './support/metrics.js'
test('reported zeros, absent and inconsistent reasoning counters cannot collapse into one number', async () => {
  const data = [
    { outputTokens: 8, reasoningTokens: 4 },
    { outputTokens: 2, reasoningTokens: 0 },
    { outputTokens: 10 },
    { outputTokens: 0, reasoningTokens: 0 },
    { outputTokens: 1, reasoningTokens: 2 },
  ]
  const agent = samples(data.map((usage) => ({ usage })))
  const [s, z] = await check('', {}, agent)
  assert.match(s, /40%.*1 missing.*1 inconsistent.*1 zero output/)
  assert.match(s, /\t0 %\t/)
  assert.match(z, /未上报/)
  const [only] = await check('', {}, samples([{ usage: { outputTokens: 10 } }]))
  assert.doesNotMatch(only, /0%/)
})

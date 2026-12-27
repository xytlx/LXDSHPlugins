import test from 'node:test'
import assert from 'node:assert/strict'
import { create } from '../packages/lx-decode-rate-trend/src/feature.js'
import { run } from './support/live.js'
const check = run(create)
import { samples } from './support/metrics.js'
test('decode aggregate is a ratio of totals, retries, invalid and missing samples separate', async () => {
  const agent = samples([
    { wait: 5, decode: 1000, usage: { outputTokens: 20 } },
    { wait: 3, decode: 3000, usage: { outputTokens: 30 } },
    { wait: 2, decode: 0, usage: { outputTokens: 5 } },
    { wait: 1, retry: true, usage: { outputTokens: 10 } },
    { wait: 5 },
  ])
  const [s, z] = await check('', {}, agent)
  assert.match(s, /12\.5 tok\/s.*2 measured.*1 retried.*2 missing/)
  assert.match(s, /20 tok\/s/)
  assert.match(z, /重试/)
  assert.doesNotMatch((await check('', {}, samples([{ wait: null }])))[0], /0 tok\/s/)
})

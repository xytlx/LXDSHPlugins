import test from 'node:test'
import assert from 'node:assert/strict'
import { create } from '../packages/lx-reply-wait-chart/src/feature.js'
import { run } from './support/live.js'
const check = run(create)
import { samples } from './support/metrics.js'
test('strict budget, streaks, packed first token deltas and retry exclusions', async () => {
  const run = [{ type: 'text-chunks', time0: 10010, dt: [90], texts: ['', 'x'] }]
  const agent = samples([
    { wait: 100, run },
    { wait: 110 },
    { wait: 180 },
    { wait: 1000, retry: true },
    { wait: null },
  ])
  const [s, z] = await check('100', {}, agent)
  assert.match(s, /P95 180 ms.*2 over.*streak 2.*1 retried.*1 missing/)
  assert.match(s, /100 ms.*within/)
  assert.match(z, /超时|超出/)
  await assert.rejects(check('0', {}, agent))
})
test('P95 uses nearest rank and excludes the highest of twenty waits', async () => {
  const agent = samples(Array.from({ length: 20 }, (_, i) => ({ wait: i + 1 })))
  assert.match((await check('5', {}, agent))[0], /P95 19 ms/)
})

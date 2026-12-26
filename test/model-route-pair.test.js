import test from 'node:test'
import assert from 'node:assert/strict'
import { create } from '../packages/lx-model-route-pair/src/feature.js'
import { run, text, io } from '../tooling/fixture-files.js'

test('model and provider differences are independent, no remote queries', async () => {
  const base = {
    provider: 'local-test',
    model: 'model-a',
    apiKey: 'hidden',
    endpoint: 'https://private.invalid',
  }
  const fn = create({ ctx: { agentDefaultModel: { currentSelection: () => base } } })
  const check = async (route) => text(await fn({ agent: { model: { current: () => route } } }))
  const match = await check(base)
  assert.match(match, /Routes match/)
  assert.doesNotMatch(match, /hidden|private/)
  assert.match(await check({ ...base, model: 'model-b' }), /Model differs/)
  assert.match(await check({ ...base, provider: 'second' }), /Provider differs/)
  const two = await check({
    provider: 'https://private.invalid/?token=key',
    model: 'sk-' + '0'.repeat(26),
  })
  assert.match(two, /Provider and model differ/)
  assert.doesNotMatch(two, /private|000000|token/)
})
test('missing selections cannot appear as matching routes', async () => {
  assert.match(text(await create({ ctx: {} })({ agent: {} })), /unavailable/i)
})

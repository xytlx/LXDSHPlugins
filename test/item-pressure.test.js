import assert from 'node:assert/strict'
import test from 'node:test'
import { create } from '../packages/lx-item-pressure/src/feature.js'
import { run } from './support/live.js'
const check = run(create)
const session = {
  deriveMessages: () => [
    { role: 'user', content: [{ type: 'text', text: 'PRIVATE' }, { type: 'image' }] },
    { role: 'assistant', content: [{ type: 'text', text: 'PRIVATE' }] },
    { role: 'tool', content: [{ type: 'text', text: 'PRIVATE' }] },
  ],
}
test('compares message and block counts as distinct measures with no provider claims', async () => {
  const [en, zh] = await check('4', {}, { session })
  assert.match(en, /3 messages · 4 blocks/)
  assert.match(en, /text · 3/i)
  assert.match(en, /1 left/)
  assert.match(zh, /内容块已达阈值/)
  assert.match(zh, /网关/)
})
test('missing surface and invalid thresholds stay explicit', async () => {
  assert.match((await check('10', {}, {}))[0], /unavailable/)
  await assert.rejects(check('0', {}, { session }), (e) => !!e.copy)
  await assert.rejects(check('1.4', {}, { session }), (e) => !!e.copy)
})

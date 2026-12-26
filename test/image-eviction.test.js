import assert from 'node:assert/strict'
import test from 'node:test'
import { create } from '../packages/lx-image-eviction/src/feature.js'
import { stream, inspect, t, u, a } from './support/events.js'
const check = inspect(create)
const off = (seq, ...imageIndexes) => ['image/offload', { targets: [{ seq, imageIndexes }] }]
test('maps repeated image occurrences to their original turn without opening attachments', async () => {
  const dx = {
    type: 'image',
    get attachment() {
      throw Error('bytes may not be read')
    },
  }
  const [en, zh] = await check([
    ['turn/start', { turn: 4 }],
    ['user/message', { source: { kind: 'user' }, content: [dx, dx, t('PRIVATE')] }],
    off(1, 0, 1),
    off(1, 1),
    off(800, 2),
  ])
  assert.match(en, /3 distinct · 1 repeated/)
  assert.match(en, /T4 · @1 · image 2 · ×2/)
  assert.match(zh, /原消息未知/)
})
test('an empty log never implies an image is still present', async () => {
  assert.match((await check([]))[0], /No offload/)
  assert.match((await check([off(9, -1)]))[0], /invalid 1/i)
})

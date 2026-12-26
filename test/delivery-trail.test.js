import assert from 'node:assert/strict'
import test from 'node:test'
import { create } from '../packages/lx-delivery-trail/src/feature.js'
import { stream, inspect, t, u, a } from './support/events.js'
const check = inspect(create)
const send = (turn, ...paths) => [
  'deliverables/presented',
  { turn, files: paths.map((path) => ({ path, description: 'PRIVATE' })) },
]
test('merges equivalent separators, reports repeat and basename collisions without directories', async () => {
  const [en, zh] = await check([
    send(1, 'PRIVATE/a/run.pdf', 'PRIVATE/b/run.pdf'),
    send(3, 'PRIVATE\\a\\run.pdf'),
  ])
  assert.match(en, /2 paths · 3 deliveries/)
  assert.match(en, /run.pdf · ×2 · T3/)
  assert.match(zh, /同名异址/)
})
test('does not infer delivery from prose', async () => {
  assert.match((await check([a(1, 'file.pdf')]))[0], /No files/)
  const [en] = await check([
    send(4, 'file:///PRIVATE/data.txt?token=PRIVATE', 'file:///PRIVATE/b.txt'),
  ])
  assert.doesNotMatch(en, /token=/)
})

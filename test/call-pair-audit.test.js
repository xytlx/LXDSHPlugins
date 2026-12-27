import test from 'node:test'
import assert from 'node:assert/strict'
import { create } from '../packages/lx-call-pair-audit/src/feature.js'
import { run } from './support/live.js'
const check = run(create)
import { stream } from './support/events.js'
const call = (callId) => [
  'tool/call',
  { turn: 2, step: 3, name: 'read', callId, arguments: 'PRIVATE' },
]
const result = (id, x = id, step = 3) => [
  'tool/result',
  { step, turn: 2, message: { toolCallId: id, source: { callId: x } } },
]
const runItems = async (items) => (await check('', {}, { session: stream(items) }))[0]
test('parallel receipts can return in either order, duplicate and contradictory IDs are reported', async () => {
  assert.match(
    await runItems([call('a'), call('b'), result('b'), result('a')]),
    /2 matched.*0 issues/,
  )
  const s = await runItems([
    call(''),
    call('c'),
    call('c'),
    result('c', 'd'),
    call('a'),
    result('a', 'a', 5),
    result('z'),
    call('z'),
  ])
  for (const word of ['missing ID', 'duplicate', 'inconsistent', 'step', 'before'])
    assert.ok(s.includes(word), s)
})
test('edge observations and completed turns are separate', async () => {
  const s = await runItems([result('u'), call('a'), ['turn/end', { turn: 2 }], call('c')])
  assert.match(s, /unanswered/)
  assert.match(s, /boundary|pending/)
})

import assert from 'node:assert/strict'
import test from 'node:test'
import { create } from '../packages/lx-call-refrain/src/feature.js'
import { stream, inspect, t, u, a } from './support/events.js'
const check = inspect(create)
const call = (turn, name, callId) => ['tool/call', { turn, name, callId, arguments: 'PRIVATE' }]
const finish = (turn, callId, isError) => [
  'tool/result',
  { turn, message: { source: { callId }, isError, content: [t('PRIVATE')] } },
]
test('reports minimal periods and failures without counting results as calls', async () => {
  const [en, zh] = await check([
    call(2, 'read', 'r1'),
    finish(2, 'r1', true),
    call(2, 'list', 'a1'),
    call(2, 'read', 'r2'),
    call(2, 'list', 'a2'),
    call(2, 'read', 'r3'),
    call(2, 'list', 'a3'),
    finish(2, 'a3', false),
  ])
  assert.match(en, /read → list · ×3/)
  assert.match(en, /1 failed · 4 unknown/)
  assert.match(zh, /周期 2/)
  assert.match(zh, /不能据此/)
})
test('two repetitions and different turns cannot combine into a cycle, long runs stay bounded', async () => {
  assert.match(
    (await check([call(1, 'x', '1'), call(1, 'x', '2'), call(2, 'x', '3')]))[0],
    /No repeated sequence/,
  )
  assert.match(
    (await check(Array.from({ length: 1999 }, (_, i) => call(2, 'read', String(i)))))[0],
    /read · ×1999/,
  )
})

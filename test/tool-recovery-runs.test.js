import test from 'node:test'
import assert from 'node:assert/strict'
import { create } from '../packages/lx-tool-recovery-runs/src/feature.js'
import { run } from './support/live.js'
const check = run(create)
import { stream } from './support/events.js'
test('successful results end only the matching tool run; unmatched events remain unclassified', async () => {
  let id = 0
  const call = (name, isError) => {
    const callId = 'call' + ++id
    return [
      ['tool/call', { turn: 1, step: id, callId, name }],
      ['tool/result', { turn: 1, step: id, message: { isError, source: { callId } } }],
    ]
  }
  const session = stream([
    ...call('a', true),
    ...call('b', true),
    ...call('a', true),
    ...call('a', false),
    ['tool/result', { message: { source: { callId: 'PRIVATE' } } }],
  ])
  const [s, z] = await check('', {}, { session })
  assert.match(s, /1 recovered.*1 open.*1 unmatched/)
  assert.match(s, /a\t2 .*recovered.*@1.*@7/)
  assert.match(s, /b\t1 .*open/)
  assert.match(z, /未见成功/)
  assert.doesNotMatch(s, /task complete/)
})

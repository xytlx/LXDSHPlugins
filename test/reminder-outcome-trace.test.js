import test from 'node:test'
import assert from 'node:assert/strict'
import { create } from '../packages/lx-reminder-outcome-trace/src/feature.js'
import { run } from './support/live.js'
const check = run(create)
import { stream, u, a } from './support/events.js'
const notice = u('PRIVATE', 'schedule')
const end = (turn, kind) => ['turn/end', { turn, reason: { kind } }]
test('a completed turn still needs a final reply, aborted and failed deliveries stay separate', async () => {
  const list = [
    notice,
    a(1, 'PRIVATE'),
    end(1, 'completed'),
    notice,
    end(2, 'error'),
    notice,
    end(3, 'aborted'),
    notice,
    a(4, [{ type: 'tool-call' }]),
    end(4, 'completed'),
    notice,
  ]
  const [s, z] = await check('', {}, { session: stream(list) })
  assert.match(s, /replied 1.*failed 1.*cancelled 1.*no final 2/i)
  assert.match(z, /无最终回复/)
  assert.match(
    (await check('', {}, { session: stream([u('schedule'), a(1, 'hello')]) }))[0],
    /0 notices/,
  )
})
test('two co-delivered notices cannot claim the same successful reply', async () => {
  const [s] = await check(
    '',
    {},
    { session: stream([notice, notice, a(1, 'PRIVATE'), end(1, 'completed')]) },
  )
  assert.match(s, /replied 0/)
  assert.match(s, /ambiguous 2/i)
})

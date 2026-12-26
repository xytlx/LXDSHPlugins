import test from 'node:test'
import assert from 'node:assert/strict'
import { create } from '../packages/lx-tool-latency-log/src/feature.js'
import { run, text, io } from '../tooling/fixture-files.js'

test('observe only this session, all failures counted, calls unmodified, no argument retention', async () => {
  let hook,
    clock = 0
  const ctx = {
    on: (event, f) => {
      assert.equal(event, 'tools/execute')
      hook = f
    },
  }
  const fn = create({ ctx, now: () => clock }),
    agent = { session: {} },
    other = { session: {} }
  const simulate = (name, ms, reply, who = agent) =>
    hook({ agent: who, name, arguments: 'secret' }, async () => {
      clock += ms
      if (reply instanceof Error) throw reply
      return reply
    })
  const ok = { isError: false, content: 'secret' }
  assert.equal(await simulate('read', 4, ok), ok)
  await simulate('write', 110, { isError: true })
  await assert.rejects(simulate('read', 2, Error('not logged')), /not logged/)
  await simulate('unrelated', 400, ok, other)
  const summary = text(await fn({ agent, op: 'check' }))
  assert.match(summary, /3 calls.*2 failures/)
  assert.match(summary, /read.*2 calls.*1 failed.*6 ms/)
  assert.ok(summary.indexOf('write') < summary.indexOf('read'))
  assert.doesNotMatch(summary, /secret|not logged|unrelated/)
  await fn({ agent, op: 'clear' })
  assert.match(text(await fn({ agent })), /No completed/)
  assert.match(text(await fn({ agent: other })), /unrelated/)
})
test('clear ignores in-flight work from the previous interval and a missing agent is transparent', async () => {
  let hook
  const fn = create({ ctx: { on: (_, fn) => (hook = fn) } })
  const agent = { session: {} }
  let end
  const pending = hook(
    { name: 'work', agent },
    () =>
      new Promise((r) => {
        end = r
      }),
  )
  await fn({ agent, op: 'clear' })
  end({ isError: false })
  await pending
  await hook({ name: 'other' }, async () => ({ isError: false }))
  assert.match(text(await fn({ agent })), /No completed/)
})

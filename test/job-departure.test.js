import test from 'node:test'
import assert from 'node:assert/strict'
import { create } from '../packages/lx-job-departure/src/feature.js'
import { run, text, io } from '../tooling/fixture-files.js'

test('only session-owned jobs, no labels, unrelated identifiers, output or paths', async () => {
  const agent = { id: 'a' }
  const rows = [
    { owner: 'b', id: 'bash-forbidden', status: 'failed' },
    { id: 'bash-unowned', status: 'failed' },
    {
      owner: 'a',
      id: 'bash-abc',
      status: 'running',
      startedAt: 1000,
      label: 'private command',
      progress: 'private',
    },
    { owner: 'a', id: 'bash-xyz', status: 'completed', startedAt: 1000, finishedAt: 4200 },
    { owner: 'a', id: 'bash-pqr', status: 'failed', exitCode: 1, startedAt: 2000, finishedAt: 3000 },
  ]
  const find = create({
    ctx: {
      jobs: {
        list: (id) => {
          assert.equal(id, 'a')
          return rows
        },
        read: () => assert.fail(),
      },
    },
    now: () => 6000,
  })
  const result = await find({ agent })
  const s = text(result)
  assert.match(s, /1 active.*2 ended/)
  assert.match(s, /bash-abc.*5.0 s/)
  assert.match(s, /exit unknown/)
  assert.match(s, /failed.*exit 1/)
  assert.doesNotMatch(s, /private|unowned|forbidden|success/)
  assert.match(text(result, 1), /退出码未知/)
})
test('empty, missing owner, invalid exit, indeterminate and stopping states', async () => {
  let list = []
  const check = create({
    ctx: {
      jobs: {
        list: (id) => {
          assert.equal(id, 'now')
          return list
        },
      },
    },
  })
  assert.match(text(await check({ agent: { id: 'now' } })), /No jobs/)
  assert.match(text(await check({ agent: {} })), /unavailable/i)
  list = [
    { id: 'bash-a', owner: 'now', status: 'stopping' },
    { id: 'bash-b', owner: 'now', status: 'unknown' },
  ]
  const msg = text(await check({ agent: { id: 'now' } }))
  assert.match(msg, /stopping/)
  assert.match(msg, /unknown/)
})

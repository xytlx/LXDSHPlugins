import test from 'node:test'
import assert from 'node:assert/strict'
import { create } from '../packages/lx-host-bearing/src/feature.js'
import { run, text, io } from '../tooling/fixture-files.js'

test('host and folder are compared without probing remote paths', async () => {
  const agent = { session: { header: { cwd: 'C:\\Samples\\Example\\Project' } } }
  const make = (base, host) =>
    create({
      ctx: {
        workingDirectory: {
          get: (s) => {
            assert.equal(s, agent.session)
            return base
          },
          host: () => host,
        },
      },
    })({ agent })
  const local = text(await make('C:/Samples/Example/Project/', undefined))
  assert.match(local, /Local host.*matches/)
  assert.doesNotMatch(local, /Samples|Example/)
  const diff = text(await make('C:/Samples/Example/Project2'))
  assert.match(diff, /differs/)
  const remote = text(
    await make('C:/Samples/Example/Project', { cwd: '/srv/private/workspace', id: 'SECRET_HOST' }),
  )
  assert.match(remote, /Remote host.*differs/)
  assert.match(remote, /workspace/)
  assert.doesNotMatch(remote, /SECRET_HOST|\/srv|private/)
  assert.match(text(await make('/p', { cwd: null })), /unknown/i)
})
test('missing original path or missing directory service never confirms a match', async () => {
  const agent = { session: { header: {} } }
  const wd = { get: () => '/tmp', host: () => undefined }
  assert.match(text(await create({ ctx: { workingDirectory: wd } })({ agent })), /unknown/i)
  assert.match(text(await create({ ctx: {} })({ agent })), /unknown/i)
})

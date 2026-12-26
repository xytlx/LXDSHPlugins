import test from 'node:test'
import assert from 'node:assert/strict'
import { create } from '../packages/lx-tool-presence-check/src/feature.js'
import { run, text, io } from '../tooling/fixture-files.js'

test('native, program transport and missing names, no tool invoked', async () => {
  const agent = { session: {} }
  let all = [
    {
      name: 'read',
      execute() {
        assert.fail('do not call')
      },
    },
  ]
  const fn = create({
    ctx: {
      tools: {
        getAll: (a) => {
          assert.equal(a, agent)
          return all
        },
      },
    },
  })
  const inspect = async (arg) => text(await fn({ arg, agent }))
  assert.match(await inspect('read'), /Native entry/)
  assert.match(await inspect('reed'), /not visible/i)
  all = [{ name: 'run_code' }]
  assert.match(await inspect('read'), /SDK/)
  assert.match(await inspect('run_code'), /Program entry/)
  await assert.rejects(inspect('read()'))
  await assert.rejects(inspect('https://demo.invalid'))
})
test('ambiguous and inaccessible registry states are reported honestly', async () => {
  const inspect = (getAll) => create({ ctx: { tools: { getAll } } })({ agent: {}, arg: 'read' })
  assert.match(text(await inspect(() => [{ name: 'read' }, { name: 'read' }])), /ambiguous/i)
  assert.match(
    text(
      await inspect(() => {
        throw Error('private')
      }),
    ),
    /unavailable/i,
  )
})

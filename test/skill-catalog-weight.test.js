import test from 'node:test'
import assert from 'node:assert/strict'
import { create } from '../packages/lx-skill-catalog-weight/src/feature.js'
import { run } from './support/live.js'
const check = run(create)
const catalog = [
  {
    name: 'one',
    description: '中文',
    provider: 'local',
    invocation: { userInvocable: true, modelInvocable: true },
  },
  {
    name: 'two',
    description: 'abc',
    provider: 'local',
    invocation: { userInvocable: true, modelInvocable: false },
  },
  {
    name: 'tri',
    description: 'hello',
    provider: 'pack',
    invocation: { userInvocable: false, modelInvocable: true },
  },
  {
    name: 'four',
    description: '?',
    provider: 'none',
    invocation: { userInvocable: false, modelInvocable: false },
  },
]
test('UTF-8 and model-visible bytes use separate denominators, remote hosts are rejected', async () => {
  const ctx = {
    skills: {
      list: async ({ cwd }) => {
        assert.equal(cwd, '/project')
        return catalog
      },
    },
    workingDirectory: { ensure: async () => '/project', host: () => undefined },
  }
  const [s, z] = await check('', ctx, { session: {} })
  assert.match(s, /15 B.*model 11 B/)
  assert.match(s, /local.*9 B.*6 B/)
  assert.match(s, /hidden 1/)
  assert.match(z, /模型/)
  ctx.workingDirectory.host = () => 'remote'
  await assert.rejects(check('', ctx, { session: {} }))
})

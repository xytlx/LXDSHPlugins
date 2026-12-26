import assert from 'node:assert/strict'
import test from 'node:test'
import { create } from '../packages/lx-slash-prompt-lens/src/feature.js'
import { run } from './support/live.js'
const check = run(create)
const agent = { session: {} }
function catalog() {
  return {
    workingDirectory: { host: () => undefined, ensure: async () => '/local' },
    skills: {
      async list({ scope, cwd }) {
        assert.equal(scope, agent)
        assert.equal(cwd, '/local')
        return [
          {
            name: 'mapdata',
            invocation: { userInvocable: true },
            get content() {
              throw Error('body')
            },
          },
          { name: 'quiet', invocation: { userInvocable: false, modelInvocable: true } },
        ]
      },
      get() {
        throw Error('do not load skills')
      },
    },
  }
}
test('matches only complete slash words, distinguishing explicit and embedded locations', async () => {
  const [en, zh] = await check(
    '/mapdata please do not use /mapdata or /quiet /new /usr/bin /mapdata, 1/2',
    catalog(),
    agent,
  )
  assert.match(en, /2 possible triggers/)
  assert.match(en, /L1:C1 · \/mapdata · leading/)
  assert.match(en, /L1:C28 · \/mapdata · embedded/)
  assert.match(zh, /仅模型|用户不可调用/)
  assert.match(zh, /未见此技能/)
  assert.doesNotMatch(en, /usr|1\/2/)
})
test('uses scalar columns, excludes paths, rejects remote lookups and treats quoted whitespace honestly', async () => {
  assert.match((await check('😀 /mapdata', catalog(), agent))[0], /L1:C3/)
  assert.match((await check('x /mapdata.txt', catalog(), agent))[0], /0 possible triggers/)
  const c = catalog()
  c.workingDirectory.host = () => ({ id: 'remote' })
  await assert.rejects(check('/mapdata', c, agent), (e) => !!e.copy)
})

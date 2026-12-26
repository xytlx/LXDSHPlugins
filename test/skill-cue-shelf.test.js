import assert from 'node:assert/strict'
import test from 'node:test'
import { create } from '../packages/lx-skill-cue-shelf/src/feature.js'
import { run } from './support/live.js'
const check = run(create)
const skill = (name, description, whenToUse, userInvocable, modelInvocable) => ({
  name,
  description,
  whenToUse,
  path: 'PRIVATE',
  invocation: { userInvocable, modelInvocable },
})
const ctx = {
  workingDirectory: { host: () => undefined, ensure: () => '/work' },
  skills: {
    list: async () => [
      skill('grid', 'table rows', '', true, false),
      skill('table', '匹配数据', '按编号提取表格', false, true),
      skill('migrate', '表格导出', 'table', true, true),
    ],
  },
}
const agent = { session: {} }
test('ranks exact names first, reports matching fields and filters by invocation policy', async () => {
  const [en, zh] = await check('table', ctx, agent)
  assert.ok(
    en.indexOf('table · name') >= 0 && en.indexOf('table · name') < en.indexOf('grid · description'),
  )
  assert.match(zh, /仅模型/)
  const [user] = await check('table | user', ctx, agent)
  assert.doesNotMatch(user, /table · name/)
  assert.match((await check('表格 | model', ctx, agent))[1], /适用情形/)
  assert.match((await check('tabel', ctx, agent))[0], /similar name/)
})
test('no invented matches, no bodies and no unknown filtering options', async () => {
  assert.match((await check('unrelated', ctx, agent))[0], /No matching/)
  await assert.rejects(check('a | root', ctx, agent), (e) => !!e.copy)
})

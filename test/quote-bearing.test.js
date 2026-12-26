import assert from 'node:assert/strict'
import test from 'node:test'
import { create } from '../packages/lx-quote-bearing/src/feature.js'
import { stream, inspect, t, u, a } from './support/events.js'
const check = inspect(create)
test('reports code-point coordinates and normalized whitespace without echoing private text', async () => {
  const [en, zh] = await check(
    [
      ['turn/start', { turn: 1 }],
      u('😀私密key\r\n  word key word PRIVATE'),
      a(1, [{ type: 'reasoning', text: 'key word' }, t('key word')]),
      u('key word', 'context'),
      ['tool/result', { message: { content: [t('key word')] } }],
    ],
    'key word',
  )
  assert.match(en, /3 matches/)
  assert.match(en, /User · T1 · @1 · L1:C4 · whitespace/)
  assert.match(en, /L2:C8 · exact/)
  assert.match(zh, /助手 · T1 · @2/)
  assert.doesNotMatch(en, /私密|key word/)
})
test('ignores synthetic text, avoids cross-block hits and caps a repetitive search', async () => {
  assert.match((await check([a(2, [t('abc'), t('def')])], 'cde'))[0], /0 matches/)
  assert.match((await check([u('abc'.repeat(100))], 'abc'))[0], /100 matches/)
  await assert.rejects(check([], '    '), (e) => !!e.copy)
})

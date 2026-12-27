import test from 'node:test'
import assert from 'node:assert/strict'
import { create } from '../packages/lx-result-cutoffs/src/feature.js'
import { run } from './support/live.js'
const check = run(create)
import { stream, t } from './support/events.js'
const reply = (meta, text) => ['tool/result', { meta, message: { content: [t(text)] } }]
test('fields, pagination and text hints remain distinct, ordinary results are silent', async () => {
  const items = [
    reply({ truncated: true }, 'PRIVATE'),
    reply({ nextCursor: 'PRIVATE' }, 'ok'),
    reply({}, 'output truncated PRIVATE'),
    reply({}, 'ok'),
  ]
  const [s, z] = await check('', {}, { session: stream(items) })
  assert.match(s, /@0.*[Tt]runcated/)
  assert.match(s, /@1.*[Pp]age/)
  assert.match(s, /@2.*[Hh]int/)
  assert.doesNotMatch(s, /@3 ·/)
  assert.match(z, /截断/)
  assert.match((await check('', {}, { session: stream(items, 3) }))[0], /0 flagged/)
})
test('rendered JSON pages can be detected without leaking values', async () => {
  const [s] = await check(
    '',
    {},
    { session: stream([reply({}, '{"hasMore":true,"body":"PRIVATE"}')]) },
  )
  assert.match(s, /@0.*[Pp]age/)
})

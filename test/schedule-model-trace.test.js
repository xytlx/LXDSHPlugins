import test from 'node:test'
import assert from 'node:assert/strict'
import { create } from '../packages/lx-schedule-model-trace/src/feature.js'
import { run } from './support/live.js'
const check = run(create)
import { stream, a, u } from './support/events.js'
const notice = u('PRIVATE', 'schedule')
const reply = (turn, model) =>
  a(turn, 'PRIVATE', { message: { source: { kind: 'model', model }, content: [] } })
test('route attribution uses typed sources and never carries across a new ordinary input', async () => {
  const items = [
    notice,
    reply(1, 'm'),
    notice,
    reply(2, 'x'),
    notice,
    reply(3, 'm'),
    reply(3, 'x'),
    notice,
    u('private'),
    reply(4, 'm'),
  ]
  const [s, z] = await check('m', {}, { session: stream(items) })
  assert.match(s, /match 1.*different 1.*mixed 1.*unknown 1/i)
  assert.match(z, /多模型/)
  await assert.rejects(check('bad\nname', {}, { session: stream(items) }))
})

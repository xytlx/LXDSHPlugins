import assert from 'node:assert/strict'
import test from 'node:test'
import { create } from '../packages/lx-team-relay-ledger/src/feature.js'
import { stream, inspect, t, u, a } from './support/events.js'
const check = inspect(create)
const q = (teamId, id, targetId) => [
  'team/message/queued',
  { version: 2, teamId, message: { id, targetId, senderName: 'PRIVATE', content: [t('PRIVATE')] } },
]
const d = (teamId, messageId, targetId) => [
  'team/message/delivered',
  { version: 2, teamId, messageId, targetId },
]
test('receipts are scoped by team, message and target, duplicates cannot fill holes', async () => {
  const [en, zh] = await check([
    q('A', '1', 'm'),
    q('B', '1', 'm'),
    d('B', '1', 'x'),
    d('A', '1', 'm'),
    d('A', '1', 'm'),
  ])
  assert.match(en, /1 delivered · 1 without receipt/)
  assert.match(en, /Unmatched 1 · duplicate 1/)
  assert.match(zh, /缺回执/)
  assert.match(zh, /@1/)
})
test('an earlier receipt cannot close a later queued record', async () => {
  const [en] = await check([d('A', '1', 'm'), q('A', '1', 'm')])
  assert.match(en, /0 delivered · 1 without receipt/)
})

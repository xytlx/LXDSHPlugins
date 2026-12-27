import test from 'node:test'
import assert from 'node:assert/strict'
import { create } from '../packages/lx-schedule-status-board/src/feature.js'
import { run } from './support/live.js'
const check = run(create)
test('paged schedules include status and target but never title, prompt or session paths', async () => {
  const items = ['active', 'paused', 'ended', 'active'].map((status, i) => ({
    id: 'PRIVATE' + i,
    status,
    prompt: 'PRIVATE',
    title: 'PRIVATE',
    scheduledAt: i ? null : '2027-01-01T12:34:00Z',
    target: { kind: ['session', 'new', 'new_once', 'session'][i], sessionId: 'PRIVATE' },
  }))
  const offsets = []
  const ctx = {
    schedule: {
      list: async ({ offset }) => {
        offsets.push(offset)
        return { offset, total: 4, items: items.slice(offset, offset + 2) }
      },
    },
  }
  const [s, z] = await check('', ctx)
  assert.deepEqual(offsets, [0, 2])
  assert.match(s, /2 active.*1 paused.*1 ended.*1 unknown time/)
  assert.match(s, /session 2.*new 1.*new_once 1/)
  assert.match(z, /暂停/)
  items[3].id = items[0].id
  await assert.rejects(check('', ctx))
})

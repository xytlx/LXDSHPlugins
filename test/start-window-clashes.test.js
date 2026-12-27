import test from 'node:test'
import assert from 'node:assert/strict'
import { create } from '../packages/lx-start-window-clashes/src/feature.js'
import { run } from './support/live.js'
const check = run(create)
test('half-open intervals exclude touching endpoints, paused and unknown occurences', async () => {
  const times = [0, 5, 8, 18, 6, null]
  const list = times.map((n, i) => ({
    id: String(i),
    status: i === 4 ? 'paused' : 'active',
    prompt: 'PRIVATE',
    target: { kind: 'session' },
    scheduledAt: n === null ? null : new Date(Date.UTC(2026, 0, 1, 0, n)).toISOString(),
  }))
  const ctx = {
    schedule: {
      list: async ({ offset }) => ({
        items: list.slice(offset, offset + 2),
        offset,
        total: list.length,
      }),
    },
  }
  const [s, z] = await check('10', ctx)
  assert.match(s, /peak 3.*1 group.*unknown 1/i)
  assert.match(s, /#1.*#2.*#3/)
  assert.doesNotMatch(s, /#4|#5/)
  assert.match(z, /峰值/)
  await assert.rejects(check('0', ctx))
  await assert.rejects(
    check('1', { schedule: { list: async () => ({ items: [], offset: 0, total: 2 }) } }),
  )
})

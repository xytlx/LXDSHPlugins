import assert from 'node:assert/strict'
import test from 'node:test'
import { create } from '../packages/lx-todo-reprise/src/feature.js'
import { stream, inspect, t, u, a } from './support/events.js'
const check = inspect(create)
const snapshot = (...states) => [
  'todo/write',
  { todos: states.map(([content, status = 'pending']) => ({ content, status })) },
]
test('pairs duplicates by status before reporting missing, reopened and stalled items', async () => {
  const [en, zh] = await check([
    snapshot(
      ['PRIVATE1', 'completed'],
      ['PRIVATE2'],
      ['PRIVATE3', 'in_progress'],
      ['PRIVATE2', 'completed'],
    ),
    snapshot(['PRIVATE3', 'in_progress'], ['PRIVATE1'], ['PRIVATE2', 'completed'], ['PRIVATE4']),
  ])
  assert.match(en, /Reopened · #1 → #2/)
  assert.match(en, /Missing · #2/)
  assert.match(en, /Still in progress · #3 → #1/)
  assert.match(en, /Added · #4/)
  assert.match(zh, /同文重复/)
})
test('empty lists count and comparisons need two snapshots', async () => {
  assert.match((await check([snapshot()]))[0], /two snapshots/i)
  assert.match((await check([snapshot(['x']), snapshot(), snapshot(['y'])]))[0], /Added · #1/)
  assert.match((await check([snapshot(['x']), snapshot()]))[1], /消失 · #1/)
})

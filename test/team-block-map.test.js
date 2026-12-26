import assert from 'node:assert/strict'
import test from 'node:test'
import { create } from '../packages/lx-team-block-map/src/feature.js'
import { stream, inspect, t, u, a } from './support/events.js'
const check = inspect(create)
const task = (id, blockedBy = [], status = 'pending', revision = 1, teamId = 'a') => [
  'team/task',
  {
    version: 2,
    teamId,
    task: { id, blockedBy, status, revision, description: 'PRIVATE', subject: 'PRIVATE' },
  },
]
test('latest task revision, team boundaries, cycles, unknown and transitive blockers', async () => {
  const [en, zh] = await check([
    task('P'),
    task('B', ['P']),
    task('P', [], 'completed', 2),
    task('P'),
    task('B', ['P'], 'pending', 1, 'b'),
    task('C', ['D']),
    task('D', ['C']),
    task('E', ['B']),
  ])
  assert.match(en, /@1 · ready/)
  assert.match(en, /@4 · missing/)
  assert.match(en, /@5 · cycle/)
  assert.match(en, /@7 · blocked · @1/)
  assert.match(zh, /循环/)
})
test('removed prerequisites stay unverified, completed tasks are not ready', async () => {
  const [en] = await check([task('X', [], 'deleted'), task('Y', ['X']), task('Z', [], 'completed')])
  assert.match(en, /@1 · missing/)
  assert.doesNotMatch(en, /@2 · ready/)
})

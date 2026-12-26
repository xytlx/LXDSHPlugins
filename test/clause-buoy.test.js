import assert from 'node:assert/strict'
import test from 'node:test'
import { create } from '../packages/lx-clause-buoy/src/feature.js'
import { stream, inspect, t, u, a } from './support/events.js'
const check = inspect(create)
const sum = (seqs, s) => ['compaction/summary', { shadowedSeqs: seqs, summary: [t(s)] }]
test('checks literal original text across compactions, not injected or reasoning content', async () => {
  const [en, zh] = await check(
    [
      u('keep units。draft only。PRIVATE'),
      u('secret', 'context'),
      sum([0, 1], 'keep units'),
      u('keep units', 'compact-checkpoint'),
      sum([3], 'no match'),
    ],
    'keep units | draft only | secret',
  )
  assert.match(en, /#1 · kept → absent/)
  assert.match(en, /#2 · absent/)
  assert.match(en, /#3 · no original/)
  assert.match(zh, /保留 → 未命中/)
  assert.doesNotMatch(en, /secret|draft only/)
})
test('unrelated summaries cannot prove loss and literal checks do not infer meaning', async () => {
  const [en] = await check([u('A'), u('B'), sum([0], 'A'), sum([1], 'X')], 'A')
  assert.doesNotMatch(en, /kept → absent/)
  assert.match((await check([], 'something'))[0], /No compact/)
  await assert.rejects(check([], 'a | | b'), (e) => !!e.copy)
})

test('an injected notification cannot carry summary lineage', async () => {
  const [en] = await check(
    [u('keep'), sum([0], 'keep'), u('notice', 'context'), sum([2], 'other')],
    'keep',
  )
  assert.doesNotMatch(en, /kept → absent/)
})

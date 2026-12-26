import assert from 'node:assert/strict'
import test from 'node:test'
import { create } from '../packages/lx-schedule-gaps/src/feature.js'
import { examine } from './support/examine.js'
const check = examine(create)
const plan = (x) => ({ 'time.json': JSON.stringify(x) })
test('uses time zones, one-to-one receipt matching and counts duplicates and gaps', async () => {
  const data = plan({
    planned: ['2026-06-01T10:00:00+08:00', '2026-06-01T10:02:00+08:00', '2026-06-01T10:10:00+08:00'],
    received: ['2026-06-01T02:01:00Z', '2026-06-01T02:01:00Z', '2026-06-01T02:30:00Z'],
  })
  const [en, zh] = await check(data, 'time.json | 90')
  assert.match(en, /2 paired · 1 missing · 1 extra/)
  assert.match(zh, /延迟 60 秒/)
  const [one] = await check(
    plan({
      planned: ['2026-06-01T02:00:00Z', '2026-06-01T02:02:00Z'],
      received: ['2026-06-01T02:01:00Z'],
    }),
    'time.json | 90',
  )
  assert.match(one, /1 paired · 1 missing/)
})
test('no guessed time zones, invalid days or negative tolerances', async () => {
  for (const bad of ['2026-02-30T02:01:00Z', '2026-06-01T02:01:00', 'now'])
    await assert.rejects(
      check(plan({ planned: [bad], received: [] }), 'time.json | 0'),
      (e) => !!e.copy,
    )
  await assert.rejects(check(plan({ planned: [], received: [] }), 'time.json | -5'), (e) => !!e.copy)
})

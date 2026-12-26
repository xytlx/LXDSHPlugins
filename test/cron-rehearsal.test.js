import test from 'node:test'
import assert from 'node:assert/strict'
import { create } from '../packages/lx-cron-rehearsal/src/feature.js'
import { run, text, io } from '../tooling/fixture-files.js'

test('Host time utility is used for the strictly future UTC sequence, including a DST gap', async () => {
  const out = ['2026-03-07T07:30:00.000Z', '2026-03-09T06:30:00.000Z', '2026-03-10T06:30:00.000Z']
  const cron = {
    parse: (rule, z) => {
      assert.equal(rule, '30 2 * * *')
      assert.equal(z, 'America/New_York')
      return {
        kind: 'accepted',
        rule: { timeZone: z, expression: rule, next: (ms) => out.find((x) => Date.parse(x) > ms) },
      }
    },
  }
  const f = create({ ctx: {}, cron, now: () => Date.parse('2026-03-07T00:00Z') })
  const view = text(await f({ arg: '30 2 * * * | America/New_York' }))
  assert.match(view, /2026-03-07 02:30.*2026-03-07 07:30/)
  assert.match(view, /2026-03-09 02:30.*2026-03-09 06:30/)
  assert.doesNotMatch(view, /2026-03-08 02:30/)
})
test('invalid expressions, unsupported zones and impossible time sequences never hang', async () => {
  const bad = create({ ctx: {}, cron: { parse: () => ({ kind: 'rejected' }) } })
  for (const arg of ['bad', '1 1 * * | UTC', '0 9 * * * | XX/Unknown', '60 * * * * | UTC'])
    await assert.rejects(bad({ arg }))
  const frozen = create({
    ctx: {},
    cron: {
      parse: () => ({
        kind: 'accepted',
        rule: { timeZone: 'UTC', expression: '* * * * *', next: () => new Date(0).toISOString() },
      }),
    },
  })
  await assert.rejects(frozen({ arg: '* * * * * | UTC' }))
})

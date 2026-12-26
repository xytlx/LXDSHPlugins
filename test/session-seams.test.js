import test from 'node:test'
import assert from 'node:assert/strict'
import { create } from '../packages/lx-session-seams/src/feature.js'
import { run, text, io } from '../tooling/fixture-files.js'

const head = { type: 'session', version: 4, id: 'a', createdAt: 0, isSeeded: false, delegationDepth: 0 }
const event = (seq) => ({ seq, type: 'user/message', time: 10 + seq, data: { payload: 'DO_NOT_PRINT' } })
const lines = (rows) => rows.map((x) => JSON.stringify(x)).join('\n') + '\n'
const inspect = async (raw) => text((await run(create, { 'copy.jsonl': raw }, 'copy.jsonl')).result)
test('format 4 header, zero-based dense sequence and terminated tail', async () => {
  assert.match(await inspect(lines([head, event(0), event(1)])), /2 events.*0 issues/)
  assert.match(await inspect(lines([head])), /0 events.*0 issues/)
  const broken = await inspect(lines([head, event(0), event(3)]) + '{"seq":')
  assert.match(broken, /Line 3.*expected 1.*got 3/)
  assert.match(broken, /Line 4.*incomplete tail/i)
  assert.doesNotMatch(broken, /DO_NOT_PRINT|payload/)
})
test('missing header, earlier format, repeated header, incomplete newline and bad data', async () => {
  assert.match(await inspect(lines([event(0)])), /header/i)
  assert.match(await inspect(lines([{ ...head, version: 1 }])), /version/i)
  assert.match(await inspect(lines([head, head])), /Line 2/)
  assert.match(await inspect(lines([head, event(0)]).trim()), /missing final/i)
  assert.match(await inspect(lines([head, { ...event(0), time: 'oops' }])), /envelope/i)
  assert.match(await inspect(lines([head]) + 'oops\n'), /JSON/)
  await assert.rejects(inspect(''))
})

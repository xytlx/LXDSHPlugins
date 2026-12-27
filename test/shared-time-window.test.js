import test from 'node:test'
import assert from 'node:assert/strict'
import { create } from '../packages/lx-shared-time-window/src/feature.js'
import { run } from './support/live.js'
const check = run(create)
test('common UTC ranges, empty intersections and overnight shifts', async () => {
  const [s, z] = await check('2027-01-15 | Asia/Shanghai 14:00-22:00 | Europe/Paris 09:00-17:00')
  assert.match(s, /08:00.*14:00.*360 min/)
  assert.match(z, /上海|分钟/)
  assert.match((await check('2027-01-15 | UTC 23:00-02:00 | UTC 01:00-07:00'))[0], /60 min/)
  assert.match((await check('2027-01-15 | UTC 09:00-10:00 | UTC 10:00-11:00'))[0], /0 min/)
  await assert.rejects(check('2027-02-30 | UTC 09:00-10:00 | UTC 08:00-10:00'))
  await assert.rejects(check('2027-01-01 | Invalid/TZ 09:00-15:00 | UTC 01:00-02:00'))
})
test('both repeated clock intervals survive a fall-back transition', async () => {
  const [s] = await check('2026-11-01 | America/New_York 01:00-01:30 | UTC 04:00-08:00')
  assert.match(s, /05:00.*05:30/)
  assert.match(s, /06:00.*06:30/)
  assert.match(s, /60 min/)
  assert.match(
    (await check('2026-03-08 | America/New_York 02:00-03:00 | UTC 05:00-09:00'))[0],
    /0 min/,
  )
})

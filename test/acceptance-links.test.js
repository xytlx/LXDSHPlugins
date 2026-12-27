import test from 'node:test'
import assert from 'node:assert/strict'
import { create } from '../packages/lx-acceptance-links/src/feature.js'
import { examine } from './support/examine.js'
const check = examine(create)
test('only unique cases can prove coverage, skip, failure, orphan and missing remain distinct', async () => {
  const [s, z] = await check(
    {
      a: 'id\nR1\nR2\nR3\nR4\nR5\nR5',
      b: 'id,requirement,status\nA,R1,pass\nB,R2,skip\nC,R3,fail\nD,R9,pass\nE,R4,pass\nE,R4,pass',
    },
    'a | b',
  )
  for (const re of [
    /covered 1/i,
    /R2.*skipped/,
    /R3.*failed/,
    /R4.*no case/,
    /R9.*unknown/,
    /R5.*duplicate/,
    /E.*duplicate/,
  ])
    assert.match(s, re)
  assert.match(z, /重复/)
  await assert.rejects(check({ a: 'id\nR', b: 'id,requirement,status\nA,R,yes' }, 'a | b'))
})

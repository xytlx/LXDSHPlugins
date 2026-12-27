import test from 'node:test'
import assert from 'node:assert/strict'
import { create } from '../packages/lx-join-row-budget/src/feature.js'
import { examine } from './support/examine.js'
const check = examine(create)
test('exact values, empty keys, unmatched rows and Cartesian growth', async () => {
  const [s, z] = await check(
    { a: 'id,v\n"a,b",1\n"a,b",2\nu,3\n,4', b: 'k\tv\n"a,b"\t1\n"a,b"\t3\n"a,b"\t4\nv\t2\n\t1' },
    'a | b | id | k',
  )
  assert.match(s, /inner 6.*left 8.*right 8.*full 10/i)
  assert.match(s, /empty 1.*1/i)
  assert.match(s, /2 × 3 = 6/)
  assert.match(z, /空键/)
  assert.doesNotMatch(s, /a,b/)
  await assert.rejects(check({ a: 'id,id\n1,2', b: 'k\n1' }, 'a | b | id | k'))
})

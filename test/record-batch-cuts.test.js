import test from 'node:test'
import assert from 'node:assert/strict'
import { create } from '../packages/lx-record-batch-cuts/src/feature.js'
import { examine } from './support/examine.js'
const check = examine(create)
test('half-open byte ranges include CRLF, non-ASCII and invalid records', async () => {
  const f = '"中"\r\n0\nBAD\n\n{"long":true}\n1'
  const [s, z] = await check({ f }, 'f | 8')
  for (const re of [
    /batch.*\[0,7\)/i,
    /batch.*\[7,9\)/i,
    /invalid.*\[9,13\)/i,
    /blank.*\[13,14\)/i,
    /oversize.*\[14,28\)/i,
    /batch.*\[28,29\)/i,
  ])
    assert.match(s, re)
  assert.match(z, /字节/)
  await assert.rejects(check({ f }, 'f | 0'))
})
test('bad UTF-8 and initial byte order marks never change offsets', async () => {
  const [s] = await check({ f: Buffer.from([239, 187, 191, 49, 10, 255, 10, 51]) }, 'f | 10')
  assert.match(s, /batch.*\[0,5\)/i)
  assert.match(s, /invalid.*\[5,7\)/i)
  assert.match(s, /batch.*\[7,8\)/i)
})

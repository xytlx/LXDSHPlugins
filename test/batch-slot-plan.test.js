import test from 'node:test'
import assert from 'node:assert/strict'
import { create } from '../packages/lx-batch-slot-plan/src/feature.js'
import { examine } from './support/examine.js'
const check = examine(create)
test('later independent work fills a lane while an earlier resource is locked', async () => {
  const f = 'id,minutes,resource\nA,10,gpu\nB,4,gpu\nC,6,cpu\nD,1,'
  const [s, z] = await check({ f }, 'f | 2')
  assert.match(s, /14 min.*peak 2/i)
  for (const r of [/A.*0–10/, /B.*10–14/, /C.*0–6/, /D.*6–7/]) assert.match(s, r)
  assert.match(z, /通道/)
  await assert.rejects(check({ f }, 'f | 33'))
  await assert.rejects(check({ f: f + '\nD,2,' }, 'f | 2'))
})

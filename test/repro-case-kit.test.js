import test from 'node:test'
import assert from 'node:assert/strict'
import { create } from '../packages/lx-repro-case-kit/src/feature.js'
import { examine } from './support/examine.js'
const check = examine(create)
test('matched conditions expose instability, a single changed factor and complex differences', async () => {
  const f = 'version,os,result\nv1,win,pass\nv1,win,fail\nv2,win,pass\nv3,win,fail\nv1,mac,pass'
  const [s, z] = await check({ f }, 'f')
  assert.match(s, /unstable 1/i)
  assert.match(s, /version.*4.*5/)
  assert.match(s, /multi-factor 1/)
  assert.match(z, /线索/)
  assert.doesNotMatch(s, /os.*2.*3/)
  await assert.rejects(check({ f: 'os,result\na,maybe' }, 'f'))
})

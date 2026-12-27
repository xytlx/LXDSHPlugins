import test from 'node:test'
import assert from 'node:assert/strict'
import { create } from '../packages/lx-markup-loss-check/src/feature.js'
import { examine } from './support/examine.js'
const check = examine(create)
test('raw tags, hard breaks and ambiguous emphasis are located without showing body text', async () => {
  const f = '中<user>文 PRIVATE  \n示例**（术语）**结束\n\x60<x>\x60\n~~~\n<y>\n~~~\n\\<z>'
  const [s, z] = await check({ f }, 'f')
  assert.match(s, /L1:2.*[Tt]ag/)
  assert.match(s, /L1.*[Bb]reak/)
  assert.match(s, /L2.*[Ee]mphasis/)
  assert.doesNotMatch(s, /L[3-7]:/)
  assert.match(z, /标签/)
  assert.match(
    (await check({ f: 'regular **word** and <https://example.org>' }, 'f'))[0],
    /0 locations/,
  )
})

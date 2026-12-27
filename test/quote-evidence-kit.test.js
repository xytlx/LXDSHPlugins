import test from 'node:test'
import assert from 'node:assert/strict'
import { create } from '../packages/lx-quote-evidence-kit/src/feature.js'
import { examine } from './support/examine.js'
const check = examine(create)
test('checks full quoted ranges and hides source and quotation text', async () => {
  const [s, z] = await check(
    {
      a: 'PRIVATE sample\r\nb\tc\r\nlast',
      b: 'id,start,end,quote\nA,1,1,PRIVATE sample\nB,2,2,b c\nC,1,1,PRIVATE\nD,1,4,none\nE,2,3,"b\tc\nlast"',
    },
    'a | b',
  )
  for (const r of [/A.*exact/, /B.*whitespace/, /C.*mismatch/, /D.*range/, /E.*exact/])
    assert.match(s, r)
  assert.match(z, /空白/)
  await assert.rejects(check({ a: 'sample', b: 'id,start,end,quote\nA,x,1,text' }, 'a | b'))
})

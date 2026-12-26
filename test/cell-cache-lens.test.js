import assert from 'node:assert/strict'
import test from 'node:test'
import { create } from '../packages/lx-cell-cache-lens/src/feature.js'
import { examine } from './support/examine.js'
const check = examine(create)
import { book } from './support/office.js'
test('distinguishes zero, missing, empty and error caches without exposing formula or sheet names', async () => {
  const xml =
    '<c r="A1"><f>PRIVATE</f><v>0</v></c><c r="B1"><f t="shared" si="0"/></c><c r="C1" t="e"><f>PRIVATE</f><v>#DIV/0!</v></c><c r="D1" t="str"><f>PRIVATE</f><v/></c><c r="E1"><v>5</v></c>'
  const [en, zh] = await check({ 'a.xlsx': book(xml, { manual: true }) }, 'a.xlsx')
  assert.match(en, /4 formulas/)
  assert.match(en, /Cached 1/)
  assert.match(zh, /手动计算/)
  assert.match(en, /Missing · S1!B1/)
  assert.match(en, /Error · S1!C1/)
  assert.match(en, /Blank · S1!D1/)
  assert.doesNotMatch(en, /A1|E1/)
})
test('does not imply freshness and rejects truncated XML or a broken worksheet address', async () => {
  const [en] = await check({ 'a.xlsx': book('<c r="A1"><v>0</v></c>') }, 'a.xlsx')
  assert.match(en, /0 formulas/)
  assert.match(en, /freshness/i)
  for (const b of [
    book('<c>'),
    book('', { extra: { 'xl/_rels/workbook.xml.rels': '<Relationships/>' } }),
  ])
    await assert.rejects(check({ 'f.xlsx': b }, 'f.xlsx'), (e) => !!e.copy)
})
test('inferred coordinates account for skipped columns and shared formula records', async () => {
  const [en] = await check(
    { 'f.xlsx': book('<c r="F1"><v>4</v></c><c><f t="shared" si="1"/></c>') },
    'f.xlsx',
  )
  assert.match(en, /Missing · S1!G1/)
})

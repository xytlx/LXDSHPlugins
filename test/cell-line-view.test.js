import test from 'node:test'
import assert from 'node:assert/strict'
import { create } from '../packages/lx-cell-line-view/src/feature.js'
import { examine } from './support/examine.js'
const check = examine(create)
import { office, relationships } from './support/office.js'
test('sheet order follows relationships and all saved blank lines survive', async () => {
  const sheet = (x) => '<worksheet><sheetData><row r="2">' + x + '</row></sheetData></worksheet>'
  const x = office({
    'xl/workbook.xml': '<workbook><sheets><sheet r:id="b"/><sheet r:id="a"/></sheets></workbook>',
    'xl/_rels/workbook.xml.rels': relationships([
      ['a', 'worksheet', 'worksheets/1.xml'],
      ['b', 'worksheet', 'worksheets/2.xml'],
      ['t', 'sharedStrings', 'sharedStrings.xml'],
    ]),
    'xl/worksheets/2.xml': sheet('<c t="s" r="B2"><v>0</v></c>'),
    'xl/worksheets/1.xml': sheet(
      '<c r="A2" t="inlineStr"><is><r><t>A&amp;</t></r><r><t>&#10;B</t></r></is></c>',
    ),
    'xl/sharedStrings.xml': '<sst><si><t>甲&#10;&#10;乙</t></si></sst>',
  })
  const [s, z] = await check({ 'x.xlsx': x }, 'x.xlsx')
  assert.match(s, /1!B2.*1\/3.*甲/u)
  assert.match(s, /1!B2.*2\/3.*empty/)
  assert.match(s, /2!A2.*1\/2.*A&/)
  assert.match(z, /空行/)
  assert.doesNotMatch((await check({ 'x.xlsx': x }, 'x.xlsx | 2!A2'))[0], /甲/u)
  await assert.rejects(check({ 'x.xlsx': x }, 'x.xlsx | A2'))
})

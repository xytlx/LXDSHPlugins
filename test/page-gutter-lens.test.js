import assert from 'node:assert/strict'
import test from 'node:test'
import { create } from '../packages/lx-page-gutter-lens/src/feature.js'
import { examine } from './support/examine.js'
const check = examine(create)
import { office } from './support/office.js'
const section = (w, h, extra = '', margin = 1440) =>
  '<w:sectPr><w:pgSz w:w="' +
  w +
  '" w:h="' +
  h +
  '" ' +
  extra +
  '/><w:pgMar w:top="1440" w:bottom="1440" w:left="' +
  margin +
  '" w:right="' +
  margin +
  '" w:gutter="0"/></w:sectPr>'
const doc = (text) =>
  office({
    'word/document.xml':
      '<w:document><w:body><w:p><w:r><w:t>PRIVATE</w:t></w:r></w:p>' +
      text +
      '</w:body></w:document>',
  })
test('reports each section in mm with usable dimensions and changes in paper geometry', async () => {
  const xml =
    '<w:p><w:pPr>' +
    section(12240, 15840) +
    '</w:pPr></w:p>' +
    section(15840, 12240, 'w:orient="landscape"')
  const [en, zh] = await check({ 's.docx': doc(xml) }, 's.docx')
  assert.match(en, /215\.9 × 279\.4 mm/)
  assert.match(en, /165\.1 × 228\.6 mm/)
  assert.match(zh, /横向/)
  assert.match(zh, /纸张变化/)
})
test('zero size, excessive margins and inherited dimensions are not reported as good', async () => {
  const [en] = await check(
    { 's.docx': doc(section(0, 15000) + section(12000, 16000, '', 7000) + '<w:sectPr/>') },
    's.docx',
  )
  assert.match(en, /Invalid size/)
  assert.match(en, /No usable area/)
  assert.match(en, /Unknown/)
  for (const x of [
    Buffer.from('bad'),
    doc('<!DOCTYPE d>'),
    doc('<w:sectPr>'),
    office({ 'word/document.xml': '<w:document/>', '../unexpected': 'x' }),
  ])
    await assert.rejects(check({ 'a.docx': x }, 'a.docx'), (e) => !!e.copy)
})
test('top binding is deducted from height and tracked previous section settings are excluded', async () => {
  const src =
    '<w:document><w:body><w:sectPr><w:pgSz w:w="12240" w:h="15840"/><w:pgMar w:left="0" w:right="0" w:top="0" w:bottom="0" w:gutter="1440"/><w:sectPrChange>' +
    section(0, 1) +
    '</w:sectPrChange></w:sectPr></w:body></w:document>'
  const x = office({
    'word/document.xml': src,
    'word/settings.xml': '<w:settings><w:gutterAtTop/></w:settings>',
    'word/_rels/document.xml.rels':
      '<Relationships><Relationship Id="settings" Type="a/settings" Target="settings.xml"/></Relationships>',
  })
  const [en] = await check({ 'f.docx': x }, 'f.docx')
  assert.match(en, /215\.9 × 254\.0 mm/)
  assert.doesNotMatch(en, /Invalid size/)
})

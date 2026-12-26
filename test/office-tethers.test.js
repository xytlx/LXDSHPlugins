import assert from 'node:assert/strict'
import test from 'node:test'
import { create } from '../packages/lx-office-tethers/src/feature.js'
import { examine } from './support/examine.js'
const check = examine(create)
import { office, relationships } from './support/office.js'
const doc = (rows) =>
  office({
    'word/document.xml': '<w:document/>',
    'word/_rels/document.xml.rels': relationships(rows),
    'word/media/test image.png': 'png',
    bundle: 'ok',
  })
test('checks archive-relative and percent-encoded paths and separates hyperlinks from linked media', async () => {
  const d = doc([
    ['r1', 'image', 'media/test%20image.png'],
    ['r2', 'image', 'media/missing.png'],
    ['r3', 'hyperlink', 'https://PRIVATE', true],
    ['r4', 'audio', 'file:///PRIVATE', true],
    ['r5', 'package', '../bundle'],
  ])
  const [en, zh, fs] = await check({ 'doc.docx': d }, 'doc.docx')
  assert.match(en, /Internal 2/)
  assert.match(en, /Missing · word\/document.xml · r2/)
  assert.match(zh, /外部媒体 1/)
  assert.match(zh, /普通链接 1/)
  assert.deepEqual(fs.reads, ['doc.docx'])
})
test('root escape, ambiguous URI, missing owner and invalid archives cannot pass as healthy', async () => {
  const d = doc([
    ['r1', 'image', '../../img.png'],
    ['r2', 'image', 'https://PRIVATE'],
  ])
  assert.match((await check({ 'a.docx': d }, 'a.docx'))[0], /Unresolved 2/)
  const orphan = office({
    'xl/workbook.xml': '<workbook/>',
    'xl/_rels/orphan.xml.rels': relationships([['r', 'image', 'test']]),
  })
  assert.match((await check({ 'a.xlsx': orphan }, 'a.xlsx'))[0], /Missing source/)
  for (const input of [
    Buffer.from('bad'),
    office({
      'word/document.xml': 'test',
      'word/_rels/document.xml.rels': '<!DOCTYPE x><Relationships/>',
    }),
    office({ '../PRIVATE': 'a' }),
  ])
    await assert.rejects(check({ 'x.docx': input }, 'x.docx'), (e) => !!e.copy)
})
test('damaged XML part CRC, repeated relationship IDs and encrypted members are refused', async () => {
  const paths = {
    'word/document.xml': '<w:document/>',
    'word/_rels/document.xml.rels': relationships([['a', 'image', 'missing']]),
  }
  for (const d of [
    office(paths, (path, c) => {
      if (path.endsWith('rels')) c.writeUInt32LE(0, 16)
    }),
    office(paths, (_, c) => c.writeUInt16LE(1, 8)),
    doc([
      ['r', 'image', 'a'],
      ['r', 'image', 'b'],
    ]),
  ]) {
    await assert.rejects(check({ 'd.docx': d }, 'd.docx'), (e) => !!e.copy)
  }
})

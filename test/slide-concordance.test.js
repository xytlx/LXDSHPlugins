import test from 'node:test'
import assert from 'node:assert/strict'
import { create } from '../packages/lx-slide-concordance/src/feature.js'
import { run, text, io } from '../tooling/fixture-files.js'

import { crc32, deflateRawSync } from 'node:zlib'
// Small test-only ZIP fixtures; no external document assets.
function zip(entries, alter) {
  let offsets = 0,
    files = [],
    catalog = []
  for (const [name, value] of entries) {
    const original = Buffer.from(value),
      data = deflateRawSync(original),
      n = Buffer.from(name)
    const local = Buffer.alloc(30),
      central = Buffer.alloc(46)
    for (const [area, shift] of [
      [local, 0],
      [central, 2],
    ]) {
      area.writeUInt32LE(shift ? 0x02014b50 : 0x04034b50, 0)
      area.writeUInt16LE(20, 4 + shift)
      area.writeUInt16LE(8, 8 + shift)
      area.writeUInt32LE(crc32(original), 14 + shift)
      area.writeUInt32LE(data.length, 18 + shift)
      area.writeUInt32LE(original.length, 22 + shift)
      area.writeUInt16LE(n.length, 26 + shift)
    }
    central.writeUInt32LE(offsets, 42)
    alter?.(name, central)
    files.push(local, n, data)
    catalog.push(central, n)
    offsets += local.length + n.length + data.length
  }
  const toc = Buffer.concat(catalog),
    end = Buffer.alloc(22)
  end.writeUInt32LE(0x06054b50)
  end.writeUInt16LE(entries.length, 8)
  end.writeUInt16LE(entries.length, 10)
  end.writeUInt32LE(toc.length, 12)
  end.writeUInt32LE(offsets, 16)
  return Buffer.concat([...files, toc, end])
}
const slide = (x, size) =>
  '<p:sld xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"><p:cSld><p:spTree><p:sp><p:nvSpPr><p:cNvPr id="2" name="Private label"/></p:nvSpPr><p:spPr><a:xfrm><a:off x="' +
  x +
  '" y="400"/><a:ext cx="1200" cy="300"/></a:xfrm></p:spPr><p:txBody><a:p><a:r><a:rPr sz="' +
  size +
  '"/><a:t>SECRET_TEXT</a:t></a:r></a:p></p:txBody></p:sp></p:spTree></p:cSld></p:sld>'
const parts = (xml) => [
  ['[Content_Types].xml', '<Types/>'],
  [
    'ppt/presentation.xml',
    '<p:presentation xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><p:sldIdLst><p:sldId id="256" r:id="rId3"/></p:sldIdLst><p:sldSz cx="1200" cy="600"/></p:presentation>',
  ],
  [
    'ppt/_rels/presentation.xml.rels',
    '<Relationships><Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide" Target="slides/slide8.xml"/></Relationships>',
  ],
  ['ppt/slides/slide8.xml', xml],
]
const a = zip(parts(slide(300, 1800)))
const diff = async (b) => text((await run(create, { 'a.pptx': a, 'b.pptx': b }, 'a.pptx|b.pptx')).result)
test('presentation order, explicit geometry and font size drift with identical text', async () => {
  const s = await diff(zip(parts(slide(127300, 2400))))
  assert.match(s, /Slide 1.*shape 2.*position/i)
  assert.match(s, /font size.*18.*24/i)
  assert.doesNotMatch(s, /SECRET_TEXT|Private label/)
  assert.match(await diff(a), /0 changes/)
})
test('reject malformed, excessive, duplicate, external, corrupt and unsafe archives without extraction', async () => {
  const original = parts(slide(0, 1800))
  for (const other of [
    Buffer.from('bad'),
    a.subarray(0, a.length - 6),
    zip([...original, original[3]]),
    zip([...original, ['../evil', 'x']]),
    zip(parts('<!DOCTYPE x><p:sld/>')),
    zip(parts('<p:sld><a:t>')),
    zip(original, (_, c) => c.writeUInt32LE(0x7fffffff, 24)),
    zip(original, (_, c) => c.writeUInt32LE(123, 16)),
    zip(
      original.map(([k, v]) => [
        k,
        v.replace('slides/slide8.xml', 'https://private.invalid/slide8.xml'),
      ]),
    ),
  ])
    await assert.rejects(diff(other))
})

test('ordinary font color and face references change, same-style replacement text does not count', async () => {
  const styled = slide(300, 1800).replace(
    '<a:rPr sz="1800"/>',
    '<a:rPr sz="1800"><a:latin typeface="Test"/><a:solidFill><a:srgbClr val="336699"/></a:solidFill></a:rPr>',
  )
  const msg = await diff(zip(parts(styled)))
  assert.match(msg, /font family set changed/)
  assert.match(msg, /color references changed/)
  const changed = await diff(zip(parts(slide(300, 1800).replace('SECRET_TEXT', 'different content'))))
  assert.match(changed, /0 changes/)
})
test('rejects overflow after inflate, even when both header sizes agree', async () => {
  const file = zip(parts(slide(300, 1800)))
  // Truncate the declared length, keeping compressed bytes intact.
  const record = file.indexOf(Buffer.from([0x50, 0x4b, 0x01, 0x02]), file.length - 800)
  let pos = record
  while (pos >= 0 && pos + 46 < file.length && file.readUInt32LE(pos) === 0x02014b50) {
    const len = file.readUInt16LE(pos + 28)
    const fileName = file.toString('ascii', pos + 46, pos + 46 + len)
    if (fileName === 'ppt/slides/slide8.xml') {
      const at = file.readUInt32LE(pos + 42)
      file.writeUInt32LE(8, at + 22)
      file.writeUInt32LE(8, pos + 24)
      break
    }
    pos += 46 + len
  }
  await assert.rejects(diff(file))
})

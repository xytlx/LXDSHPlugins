import { crc32, deflateRawSync } from 'node:zlib'
// Small test-only ZIP fixtures; no external document assets.
export function zip(entries, alter) {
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

export const office = (parts, alter) =>
  zip([['[Content_Types].xml', '<Types/>'], ...Object.entries(parts)], alter)
export function relationships(entries) {
  return (
    '<Relationships>' +
    entries
      .map(
        ([id, type, target, external]) =>
          '<Relationship Id="' +
          id +
          '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/' +
          type +
          '" Target="' +
          target +
          '"' +
          (external ? ' TargetMode="External"' : '') +
          '/>',
      )
      .join('') +
    '</Relationships>'
  )
}
export function book(cells, { date1904 = false, manual = false, styles, extra = {} } = {}) {
  return office({
    'xl/workbook.xml':
      '<workbook><workbookPr date1904="' +
      (date1904 ? '1' : '0') +
      '"/><sheets><sheet name="PRIVATE" r:id="data"/></sheets><calcPr calcMode="' +
      (manual ? 'manual' : 'auto') +
      '"/></workbook>',
    'xl/_rels/workbook.xml.rels': relationships([
      ['data', 'worksheet', 'worksheets/sheet7.xml'],
      ['styles', 'styles', 'styles.xml'],
    ]),
    'xl/worksheets/sheet7.xml':
      '<worksheet><sheetData><row r="1">' + cells + '</row></sheetData></worksheet>',
    'xl/styles.xml':
      styles || '<styleSheet><cellXfs><xf numFmtId="0"/><xf numFmtId="14"/></cellXfs></styleSheet>',
    ...extra,
  })
}

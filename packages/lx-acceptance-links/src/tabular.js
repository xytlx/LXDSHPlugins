import { expect, smaller } from './limits.js'
// Delimiters, line breaks and doubled quotes are allowed inside quoted fields.
// A line ending after the last record does not add a phantom empty record.
export function parseTable(text, separator) {
  const rows = []
  let row = [],
    value = '',
    quoted = false,
    closed = false,
    cells = 0
  const bad = () =>
    expect(
      false,
      'Check quotation marks and field counts in record ' + (rows.length + 1) + '.',
      '请检查第 ' + (rows.length + 1) + ' 条记录的引号和列数。',
    )
  const cell = () => {
    if (++cells > 250000 || row.length >= 256) smaller()
    row.push(value)
    value = ''
    closed = false
  }
  const line = () => {
    cell()
    if (rows.length && row.length !== rows[0].length) bad()
    if (rows.length > 50000) smaller()
    rows.push(row)
    row = []
  }
  let start = 0
  for (let i = 0; i < text.length; i++) {
    const c = text[i]
    if (quoted) {
      if (c === '"') {
        if (text[i + 1] === '"') {
          value += '"'
          i++
        } else {
          quoted = false
          closed = true
        }
      } else value += c
    } else if (c === separator) cell()
    else if (c === '\n' || c === '\r') {
      line()
      if (c === '\r' && text[i + 1] === '\n') i++
      start = i + 1
    } else if (closed) bad()
    else if (c === '"') {
      if (value) bad()
      quoted = true
    } else value += c
  }
  if (quoted) bad()
  if (start < text.length) line()
  return rows
}
export async function table(files, path, max, fields = []) {
  const text = await files.text(path, max)
  const sep = /\.tsv$/iu.test(path)
    ? '\t'
    : /\.csv$/iu.test(path)
      ? ','
      : text.split(/[\r\n]/u, 1)[0].includes('\t')
        ? '\t'
        : ','
  const [keys, ...rows] = parseTable(text, sep)
  expect(
    keys &&
      keys.every((k) => k.trim() && k.length <= 256 && !/[\r\n\t]/u.test(k)) &&
      new Set(keys).size === keys.length,
    'Provide one header row with unique, nonempty names.',
    '请提供一行非空且不重名的表头。',
  )
  for (const field of fields)
    expect(
      keys.includes(field),
      'A required column is missing. Check header spelling and case.',
      '缺少必填列，请检查表头与大小写。',
    )
  return {
    keys,
    rows,
    objects: () => rows.map((row) => Object.fromEntries(keys.map((k, i) => [k, row[i]]))),
  }
}

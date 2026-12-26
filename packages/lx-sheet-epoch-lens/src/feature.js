import { openOffice, scan, invalid } from './office-parts.js'
import { cells, workbook } from './sheet-cells.js'
import { report } from './kit.js'

function calendar(code) {
  if (!code || code.length > 4096) return false
  let active = '',
    quoted = false,
    bracket = false
  for (let i = 0; i < code.length; i++) {
    const c = code[i]
    if (c === '"') {
      quoted = !quoted
      continue
    }
    if (quoted) continue
    if (c === '[') {
      bracket = true
      continue
    }
    if (c === ']') {
      bracket = false
      continue
    }
    if (bracket) continue
    if (c === '\\' || c === '_' || c === '*') {
      i++
      continue
    }
    if (c === ';') break
    active += c
  }
  return /[dy]/iu.test(active)
}
function formats(pkg, path) {
  if (!path) return [false]
  const custom = new Map(),
    ids = []
  scan(pkg.read(path), 'styleSheet', (k, a, parents) => {
    if (k === 'numFmt' && parents.at(-1) === 'numFmts')
      custom.set(Number(a.numFmtId), calendar(a.formatCode))
    if (k === 'xf' && parents.at(-1) === 'cellXfs') {
      if (ids.length >= 65536) invalid()
      ids.push(a.applyNumberFormat === '0' ? 0 : Number(a.numFmtId ?? 0))
    }
  })
  return ids.map(
    (id) =>
      custom.get(id) ??
      ((id >= 14 && id <= 17) ||
        id === 22 ||
        (id >= 27 && id <= 31) ||
        id === 34 ||
        id === 35 ||
        id === 36 ||
        (id >= 50 && id <= 58)),
  )
}
function stamp(value, use1904) {
  const days = Math.floor(value),
    seconds = Math.min(86399, Math.round((value - days) * 86400))
  const fictitious = !use1904 && days === 60
  const ms = use1904
    ? Date.UTC(1904, 0, 1) + days * 86400000
    : Date.UTC(1899, 11, 31) + (days - (days > 60 ? 1 : 0)) * 86400000
  const date = fictitious ? '1900-02-29' : new Date(ms).toISOString().slice(0, 10)
  const clock = new Date(seconds * 1000).toISOString().slice(11, 19)
  return date + ' ' + clock
}
export function create() {
  return async ({ files, arg, signal }) => {
    const pkg = await openOffice(files, arg, ['xlsx'])
    const book = workbook(pkg),
      styles = formats(pkg, book.styles)
    const rows = []
    let count = 0,
      unverified = 0
    cells(pkg, book, signal, (c) => {
      if (c.type !== 'n' || !c.stored || !c.value) return
      if (!Number.isInteger(c.style) || c.style < 0 || c.style >= styles.length) {
        unverified++
        return
      }
      if (!styles[c.style]) return
      const v = Number(c.value)
      if (!Number.isFinite(v) || v < 0 || v >= 2957004) {
        unverified++
        return
      }
      count++
      if (rows.length >= 16) return
      const early = stamp(v, false),
        late = stamp(v, true)
      rows.push(
        [0, 1].map(
          (j) =>
            c.ref +
            ' · 1900 → ' +
            early +
            (Math.floor(v) === 60 ? [' (fictitious)', '（虚构）'][j] : '') +
            ' · 1904 → ' +
            late,
        ),
      )
    })
    const epoch = book.epoch ? '1904' : '1900'
    rows.unshift([
      'From serial 61 the offset is 1462 days. Serial 60 in the 1900 system is fictitious.',
      '从序号 61 起相差 1462 天。1900 系统的序号 60 是虚构日期。',
    ])
    if (unverified || book.other)
      rows.push([
        'Unverified cells ' + unverified + ' · other sheets ' + book.other,
        '未核实单元格 ' + unverified + ' · 其他工作表 ' + book.other,
      ])
    if (count > 16) rows.push(['First 16 examples shown.', '仅展示前 16 例。'])
    return report(
      [
        epoch + ' system · ' + count + ' calendar cells',
        epoch + ' 日期系统 · ' + count + ' 个日期单元格',
      ],
      rows,
    )
  }
}

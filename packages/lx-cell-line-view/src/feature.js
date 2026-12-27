import { clean, expect, parts, report, smaller } from './limits.js'
import { openOffice, scan, relations, invalid } from './office-parts.js'
import { workbook } from './sheet-cells.js'
function shared(pkg) {
  const ref = [...relations(pkg, 'xl/workbook.xml').values()].find(
    (x) => x.kind === 'sharedStrings',
  )
  const all = []
  const path = ref?.path ?? 'xl/sharedStrings.xml'
  if (!pkg.has(path)) return all
  let text
  scan(
    pkg.read(path),
    'sst',
    (k) => {
      if (k === 'si') text = ''
    },
    (k) => {
      if (k === 'si') {
        all.push(text)
        text = undefined
      }
    },
    (s, parents) => {
      if (text !== undefined && parents.at(-1) === 't' && !parents.includes('rPh')) text += s
    },
  )
  return all
}
export function create() {
  return async ({ files, arg, signal }) => {
    const [path, raw] = parts(arg, 1, 2),
      filter = raw?.toUpperCase()
    expect(
      !filter || /^[1-9]\d{0,2}![A-Z]{1,3}[1-9]\d{0,6}$/u.test(filter),
      'Use a sheet number and cell such as 2!A1.',
      '请使用表格序号与地址，例如 2!A1。',
    )
    const pkg = await openOffice(files, path, ['xlsx']),
      book = workbook(pkg),
      strings = shared(pkg),
      rows = []
    let cells = 0,
      total = 0,
      cost = 0,
      truncated = 0,
      missingRef = 0,
      matched = false
    for (const { index, path: part } of book.sheets) {
      signal.throwIfAborted()
      if (filter && !filter.startsWith(index + '!')) continue
      let cell
      scan(
        pkg.read(part),
        'worksheet',
        (k, a, parents) => {
          if (k !== 'c' || parents.at(-1) !== 'row') return
          if (!a.r) {
            missingRef++
            return
          }
          if (!/^[A-Z]{1,3}[1-9]\d{0,6}$/u.test(a.r)) invalid()
          const ref = index + '!' + a.r
          if (filter && ref !== filter) return
          matched = true
          if (['s', 'inlineStr', 'str'].includes(a.t)) cell = { ref, type: a.t, value: '' }
        },
        (k, parents) => {
          if (!cell || k !== 'c' || parents.at(-1) !== 'row') return
          const { type, value, ref } = cell
          cell = undefined
          if (type === 's' && !/^\d{1,9}$/u.test(value.trim())) invalid()
          const saved = type === 's' ? strings[Number(value)] : value
          if (saved === undefined) invalid()
          if ((cost += saved.length) > 8 * 1024 * 1024) smaller()
          const lines = saved
            .replace(/_x000([aAdD])_/gu, (_, x) => (x.toLowerCase() === 'a' ? '\n' : '\r'))
            .split(/\r\n?|\n/u)
          if (lines.length < 2) return
          cells++
          total += lines.length
          for (const [i, line] of lines.entries()) {
            if (rows.length >= 80) break
            const prefix = ref + ' · ' + (i + 1) + '/' + lines.length + ' · '
            const text = clean(line, 184) + (line.length > 184 ? '…' : '')
            if (line.length > 184) truncated++
            rows.push([prefix + (text || '(empty)'), prefix + (text || '（空行）')])
          }
        },
        (s, p) => {
          if (!cell || p.includes('rPh')) return
          if (cell.type === 'inlineStr' ? p.at(-1) === 't' : p.at(-1) === 'v') cell.value += s
        },
      )
    }
    expect(
      !filter || matched,
      'Cell not found. Check the sheet position and address.',
      '未找到单元格，请检查表格位置与地址。',
    )
    const shown = rows.length
    rows.push([
      'Shown ' +
        shown +
        '/' +
        total +
        ' · shortened ' +
        truncated +
        ' · missing addresses ' +
        missingRef,
      '已显示 ' +
        shown +
        '/' +
        total +
        ' · 缩短 ' +
        truncated +
        ' 项 · 缺少地址 ' +
        missingRef +
        ' 项',
    ])
    return report(
      [
        cells + ' multiline cells · ' + total + ' lines',
        cells + ' 个多行单元格 · 共 ' + total + ' 行',
      ],
      rows,
    )
  }
}

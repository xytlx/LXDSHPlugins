import { openOffice } from './office-parts.js'
import { cells, workbook } from './sheet-cells.js'
import { report } from './kit.js'
const states = [
  ['Missing', '缺失'],
  ['Blank', '空结果'],
  ['Error', '错误'],
  ['Cached', '有缓存'],
]
export function create() {
  return async ({ files, arg, signal }) => {
    const pkg = await openOffice(files, arg, ['xlsx']),
      book = workbook(pkg)
    const counts = [0, 0, 0, 0],
      issues = []
    cells(pkg, book, signal, (c) => {
      if (!c.formula) return
      const state = !c.stored ? 0 : !c.value ? 1 : c.type === 'e' ? 2 : 3
      counts[state]++
      if (state !== 3 && issues.length < 30) issues.push(states[state].map((s) => s + ' · ' + c.ref))
    })
    const total = counts.reduce((a, b) => a + b, 0)
    const rows = [
      [0, 1].map((j) => [3, 0, 1, 2].map((i) => states[i][j] + ' ' + counts[i]).join(' · ')),
      book.manual
        ? ['Manual calculation · consider recalculating a copy.', '手动计算 · 建议在副本中复算。']
        : ['Manual calculation is not explicitly selected.', '未明确采用手动计算。'],
      [
        'Stored results do not establish freshness. Formulas were not evaluated.',
        '缓存不代表最新结果，未执行公式。',
      ],
      ...issues,
    ]
    if (total - counts[3] > issues.length)
      rows.push(['First 30 locations shown.', '仅列出前 30 个位置。'])
    if (book.other)
      rows.push(['Other sheet types skipped · ' + book.other, '跳过其他工作表类型 · ' + book.other])
    return report(
      [
        total +
          ' formulas · ' +
          book.sheets.length +
          (book.sheets.length === 1 ? ' worksheet' : ' worksheets'),
        total + ' 个公式 · ' + book.sheets.length + ' 个工作表',
      ],
      rows,
    )
  }
}

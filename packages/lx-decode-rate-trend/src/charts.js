import { clean, report } from './kit.js'
// Plain-text columns also serve the Web client. Never interpolate report data as HTML.
export const same = (s) => [s, s]
export const round = (n) => Number(n.toFixed(2))
export function bar(label, value, unit, category, detail) {
  return [0, 1].map((i) =>
    [label[i], value == null ? '—' : round(value) + ' ' + unit[i], category[i], detail[i]]
      .map((s) => clean(s, 200))
      .join('\t'),
  )
}
export function chart(head, rows, cap = 100) {
  if (rows.length <= cap) return report(head, rows)
  return report(head, [
    ...rows.slice(0, cap),
    [
      'Showing ' + cap + ' of ' + rows.length + ' rows. Totals cover all entries.',
      '显示前 ' + cap + ' 行，共 ' + rows.length + ' 行。汇总包含全部条目。',
    ],
  ])
}

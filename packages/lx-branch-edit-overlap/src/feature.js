import { clean, limited, parts } from './limits.js'
import { changes } from './changes.js'
const tags = [
  ['disjoint', '同文件不同区间'],
  ['boundary insertion', '边界插入'],
  ['same insertion', '同位插入'],
  ['line overlap', '原行重叠'],
  ['manual check', '同文件需人工核对'],
]
function compare(a, b) {
  if (
    a.binary ||
    b.binary ||
    !a.before ||
    !b.before ||
    !a.after ||
    !b.after ||
    !a.edits.length ||
    !b.edits.length
  )
    return { kind: 4, where: '' }
  let kind = 0,
    where = '',
    i = 0,
    j = 0
  while (i < a.edits.length && j < b.edits.length) {
    const x = a.edits[i],
      y = b.edits[j],
      start = Math.max(x.before, y.before),
      left = x.before + x.removed,
      right = y.before + y.removed,
      end = Math.min(left, right)
    let next = 0
    if (start < end) next = 3
    else if (start === end) {
      if (!x.removed && !y.removed) next = 2
      else if (!x.removed || !y.removed) {
        const range = x.removed ? x : y
        next = start === range.before || start === range.before + range.removed ? 1 : 3
      }
    }
    if (next > kind) {
      kind = next
      where =
        start === end
          ? ' · L' + start + ' ↔ L' + (start + 1)
          : ' · L' + (start + 1) + (end > start + 1 ? '–L' + end : '')
    }
    if (left <= right) i++
    if (right <= left) j++
  }
  return { kind, where }
}
export function create() {
  return async ({ files, arg }) => {
    const [a, b] = parts(arg, 2)
    const one = await changes(files, a),
      two = await changes(files, b),
      rows = []
    for (const x of one)
      for (const y of two) {
        if (x.key !== y.key && x.after !== y.after) continue
        if (x.key !== y.key && x.after === null) continue
        const { kind, where } = x.key === y.key ? compare(x, y) : { kind: 4, where: '' }
        if (rows.length < 500)
          rows.push({ kind, pair: tags[kind].map((s) => clean(x.key) + ' · ' + s + where) })
        else
          return limited(
            ['More than 500 pairs. Narrow your selection.', '超过 500 组，请缩小范围。'],
            [],
          )
      }
    return limited(
      [
        rows.length +
          ' shared file pairs · ' +
          rows.filter((r) => r.kind === 3).length +
          ' overlaps',
        rows.length + ' 组同文件改动 · ' + rows.filter((r) => r.kind === 3).length + ' 处重叠',
      ],
      rows.sort((a, b) => b.kind - a.kind).map((x) => x.pair),
    )
  }
}

import { limited, MiB, parts } from './limits.js'
import { table } from './tabular.js'
function inventory({ rows, keys }, key) {
  const pos = keys.indexOf(key),
    counts = new Map()
  let empty = 0
  for (const [index, row] of rows.entries()) {
    const k = row[pos]
    if (k === '') {
      empty++
      continue
    }
    const rec = counts.get(k) ?? { first: index + 2, n: 0 }
    rec.n++
    counts.set(k, rec)
  }
  return { counts, empty }
}
export function create() {
  return async ({ files, arg }) => {
    const [a, b, x, y] = parts(arg, 4)
    const l = inventory(await table(files, a, 2 * MiB, [x]), x),
      r = inventory(await table(files, b, 2 * MiB, [y]), y)
    let inner = 0,
      left = l.empty,
      right = r.empty
    const hot = []
    for (const [k, u] of l.counts) {
      const v = r.counts.get(k)
      if (!v) {
        left += u.n
        continue
      }
      const n = u.n * v.n
      inner += n
      if (u.n > 1 && v.n > 1) hot.push({ u, v, n })
    }
    for (const [k, v] of r.counts) if (!l.counts.has(k)) right += v.n
    const rows = hot
      .sort((a, b) => b.n - a.n)
      .map(({ u, v, n }) => {
        const num = u.n + ' × ' + v.n + ' = ' + n
        return [
          'First records L' + u.first + ' / R' + v.first + ' · ' + num,
          '起始记录 左' + u.first + ' / 右' + v.first + ' · ' + num,
        ]
      })
    rows.unshift([
      'Unmatched ' +
        left +
        ' / ' +
        right +
        ' · empty ' +
        l.empty +
        ' / ' +
        r.empty +
        ' · many-to-many ' +
        hot.length,
      '未匹配 ' +
        left +
        ' / ' +
        right +
        ' · 空键 ' +
        l.empty +
        ' / ' +
        r.empty +
        ' · 多对多 ' +
        hot.length,
    ])
    return limited(
      [
        'Inner ' +
          inner +
          ' · left ' +
          (inner + left) +
          ' · right ' +
          (inner + right) +
          ' · full ' +
          (inner + left + right),
        '内连接 ' +
          inner +
          ' · 左连接 ' +
          (inner + left) +
          ' · 右连接 ' +
          (inner + right) +
          ' · 全连接 ' +
          (inner + left + right),
      ],
      rows,
    )
  }
}

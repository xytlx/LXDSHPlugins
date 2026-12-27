import { count, expect, MiB, parts, smaller, withData } from './limits.js'
import { lines, escaped } from './markup.js'
function cells({ raw, mask }) {
  const values = []
  let start = 0,
    pipes = 0
  for (let i = 0; i < mask.length; i++) {
    if (mask[i] !== '|' || escaped(mask, i)) continue
    const piece = raw.slice(start, i).trim()
    if (pipes || piece) values.push(piece)
    pipes++
    start = i + 1
  }
  if (!pipes) return
  if (raw.slice(start).trim()) values.push(raw.slice(start).trim())
  return values
}
export function create() {
  return async ({ files, arg }) => {
    const [path, n] = parts(arg, 2),
      id = count(n, 30000)
    const source = lines(await files.text(path, MiB))
    let which = 0
    for (let i = 1; i < source.length; i++) {
      const h = source[i - 1],
        d = source[i]
      if (h.n + 1 !== d.n) continue
      const separator = cells(d)
      if (!separator?.length || !separator.every((x) => /^:?-+:?$/u.test(x))) continue
      const keys = cells(h)
      if (!keys || keys.length !== separator.length) continue
      const rows = [keys]
      let next = d.n + 1
      while (i + 1 < source.length && source[i + 1].n === next) {
        const values = cells(source[i + 1])
        if (!values) break
        rows.push(values)
        next++
        i++
      }
      if (++which !== id) continue
      let protectedCount = 0
      function render(s) {
        let value = s
          .replace(/\\\|/gu, '|')
          .replace(/<br\s*\/?>/giu, '\\n')
          .replaceAll('\t', '\\t')
        if (/^\x60[^\x60]*\x60$/u.test(value)) value = value.slice(1, -1)
        if (/^[\s\p{Cf}\p{Cc}]*[=+@＝＋＠－-]/u.test(value)) {
          protectedCount++
          value = "'" + value
        }
        return value
      }
      if (rows.length > 5000) smaller()
      const tsv = rows
        .map((r, index) => {
          expect(
            r.length === keys.length,
            'Column count differs at table row ' + (index + 1) + '. Escape literal pipes.',
            '表内第 ' + (index + 1) + ' 行列数不符，请转义单元格内的竖线。',
          )
          return r.map(render).join('\t')
        })
        .join('\n')
      const size = rows.length + ' × ' + keys.length
      return withData(
        [
          'Table ' + id + ' · ' + size + ' · guarded ' + protectedCount,
          '表格 ' + id + ' · ' + size + ' · 保护 ' + protectedCount + ' 处',
        ],
        [
          [
            'Line breaks appear as \\n. Check the paste as plain text.',
            '换行显示为 \\n。请按纯文本粘贴后复核。',
          ],
        ],
        tsv,
      )
    }
    expect(
      false,
      'Table not found. Check the number and separator row.',
      '未找到表格，请核对序号及分隔行。',
    )
  }
}

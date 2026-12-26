import { problem, segments, report } from './kit.js'
function* visible(s) {
  let line = 1,
    col = 1
  for (const point of s) {
    if (!/\s/u.test(point)) yield { point, line, col }
    if (point === '\n') {
      line++
      col = 1
    } else col++
  }
  yield { point: null, line, col }
}
function pair(label, zh, p) {
  return [
    label + ' · line ' + p.line + ', column ' + p.col + (p.point === null ? ' (end)' : ''),
    zh + ' · 第 ' + p.line + ' 行第 ' + p.col + ' 列' + (p.point === null ? '（结尾）' : ''),
  ]
}
function count(s) {
  let n = 0
  for (const point of s) n++
  return n
}
export function create() {
  return async ({ arg, files }) => {
    const paths = segments(arg, 2)
    if (paths.length !== 2)
      problem('Enter the original and the export separated by |.', '请用 | 分隔原文和导出文本的路径。')
    const decode = async (name) => {
      const b = await files.bytes(name, 2097152)
      try {
        const raw = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(b)
        if (!raw.includes('\0'))
          return { bom: raw.startsWith('\ufeff'), text: raw.replace(/^\ufeff/u, '') }
      } catch {
        /* use a localized error */
      }
      problem('Extract the text as UTF-8 first.', '请先将文字提取为 UTF-8 纯文本。')
    }
    const orig = await decode(paths[0]),
      next = await decode(paths[1])
    const a = orig.text.replace(/\r\n?/gu, '\n'),
      b = next.text.replace(/\r\n?/gu, '\n')
    const n = count(a) + ' → ' + count(b)
    const rows = [['Code points after line normalization · ' + n, '统一换行后的码点数 · ' + n]]
    if (orig.bom !== next.bom) rows.push(['UTF-8 BOM changed.', 'UTF-8 字节序标记发生变化。'])
    if (orig.text === next.text)
      return report(
        orig.bom === next.bom ? ['Identical text', '文本完全一致'] : ['BOM only', '仅字节序标记变化'],
        rows,
      )
    if (a === b)
      return report(
        orig.bom === next.bom
          ? ['Line endings only', '仅换行符变化']
          : ['Line endings and BOM changed', '换行符和字节序标记变化'],
        rows,
      )
    const it = visible(b)
    for (const p of visible(a)) {
      const q = it.next().value
      if (p.point !== q.point)
        return report(
          ['Content changed · first non-space difference', '内容有变化 · 首个非空白差异'],
          [pair('Original', '原文', p), pair('Export', '导出', q), ...rows],
        )
    }
    rows.push([
      'Review spaces and line breaks if structure matters.',
      '涉及排版或代码时请复核空格和换行。',
    ])
    return report(
      orig.bom === next.bom
        ? ['Whitespace only', '仅空白变化']
        : ['Whitespace and BOM changed', '空白和字节序标记变化'],
      rows,
    )
  }
}

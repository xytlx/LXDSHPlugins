import { segments, report, problem } from './kit.js'

function decode(data) {
  try {
    const text = new TextDecoder('utf-8', { fatal: true }).decode(data)
    if (!text.includes('\0'))
      return { text, bom: data[0] === 0xef && data[1] === 0xbb && data[2] === 0xbf ? 3 : 0 }
  } catch {
    /* report a localized recovery message */
  }
  problem('Use UTF-8 text files without NUL bytes.', '请使用不含空字节的 UTF-8 文本。')
}
const symbol = (s, i) => (s.charCodeAt(i) === 13 ? 10 : s.codePointAt(i))
const advance = (s, i, c) => i + (c > 65535 || (s[i] === '\r' && s[i + 1] === '\n') ? 2 : 1)
export function create() {
  return async ({ files, arg, signal }) => {
    const [left, right] = segments(arg, 2)
    if (!right)
      problem(
        'Enter the original and the pasted copy, separated by |.',
        '请用 | 分隔原文文件和粘贴副本。',
      )
    const a = decode(await files.bytes(left, 12 * 1024 * 1024)),
      b = decode(await files.bytes(right, 12 * 1024 * 1024))
    if (a.text === b.text && a.bom === b.bom) return report(['Exact match', '完全相同'])
    let i = 0,
      j = 0,
      line = 1,
      column = 1,
      eol = false
    while (i < a.text.length && j < b.text.length) {
      if ((i & 0xfff) === 0) signal.throwIfAborted()
      const c = symbol(a.text, i)
      if (c !== symbol(b.text, j)) break
      const ni = advance(a.text, i, c),
        nj = advance(b.text, j, c)
      if (c === 10) {
        line++
        column = 1
        eol ||= ni - i !== nj - j || a.text[i] !== b.text[j]
      } else column++
      i = ni
      j = nj
    }
    const details = []
    if (a.bom !== b.bom) details.push(['UTF-8 BOM differs.', 'UTF-8 字节顺序标记不同。'])
    if (i === a.text.length && j === b.text.length)
      return report(
        eol
          ? a.bom === b.bom
            ? ['Line endings only', '仅换行变化']
            : ['Line endings and BOM only', '仅换行和字节顺序标记变化']
          : ['BOM only', '仅字节顺序标记变化'],
        details,
      )
    const tag =
      j === b.text.length
        ? ['Prefix truncated', '前缀截断']
        : i === a.text.length
          ? ['Extra text', '副本有额外内容']
          : ['Diverged', '中途不同']
    const offset = a.bom + Buffer.byteLength(a.text.slice(0, i))
    const pasted = b.bom + Buffer.byteLength(b.text.slice(0, j))
    const coords = ' · L' + line + ' · C' + column
    details.unshift(
      [
        'Original byte offset ' + offset + ' · copy ' + pasted,
        '原文字节偏移 ' + offset + ' · 副本 ' + pasted,
      ],
      [
        'Bytes start at 0. Lines and Unicode code point columns start at 1.',
        '字节从 0 起算，行号与 Unicode 码点列号从 1 起算。',
      ],
    )
    if (eol) details.push(['Line endings differ in the shared prefix.', '相同前缀中存在换行差异。'])
    if (j === b.text.length)
      details.push(['Resume in the original at the position above.', '可从原文上述位置继续复制。'])
    return report(
      tag.map((t) => t + coords),
      details,
    )
  }
}

import { problem } from './kit.js'
const oversized = () =>
  problem(
    'Use a smaller Markdown excerpt (up to 60,000 lines and 32,768 characters per line).',
    '请缩小 Markdown 片段，最多 6 万行，每行不超过 32,768 字符。',
  )
export function escaped(line, pos) {
  let n = 0
  while (pos > 0 && line[--pos] === '\\') n++
  return n % 2 === 1
}
// Common inline code delimiter runs. Mask exact pairs without changing
// UTF-16 offsets, so the caller can still refer to the original line.
function hideCode(text) {
  const spans = [],
    last = new Map()
  for (const m of text.matchAll(/\x60+/gu)) {
    if (spans.length > 4096) oversized()
    const size = m[0].length
    spans.push({ at: m.index, size, next: -1 })
    if (last.has(size)) spans[last.get(size)].next = spans.length - 1
    last.set(size, spans.length - 1)
  }
  let out = '',
    from = 0
  for (let i = 0; i < spans.length; i++) {
    const { at, size, next } = spans[i]
    if (next === -1 || escaped(text, at)) continue
    out += text.slice(from, at)
    from = spans[next].at + size
    out += '\u0001'.repeat(from - at)
    i = next
  }
  return out + text.slice(from)
}
export function* markdown(source) {
  const lines = source.split(/\r\n?|\n/u)
  if (lines.length > 60000) oversized()
  let fence = null
  for (const [i, raw] of lines.entries()) {
    if (raw.length > 32768) oversized()
    const n = i + 1
    const token = /^ {0,3}(\x60{3,}|~{3,})(.*)$/u.exec(raw)
    if (fence) {
      if (token && token[1][0] === fence[0] && token[1].length >= fence.length && !token[2].trim())
        fence = null
      continue
    }
    if (token && !(token[1][0] === '\x60' && token[2].includes('\x60'))) {
      fence = token[1]
      yield { n, opening: true }
      continue
    }
    if (/^(?: {4}|\t)/u.test(raw)) continue
    yield { n, text: hideCode(raw) }
  }
}

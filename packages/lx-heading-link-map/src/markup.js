import { markdown, escaped } from './md-lines.js'
export { escaped }
// Masked text and raw source always share UTF-16 offsets.
export function lines(text) {
  const raw = text.split(/\r\n?|\n/u)
  return Array.from(markdown(text))
    .filter((x) => !x.opening)
    .map(({ n, text }) => ({ n, mask: text, raw: raw[n - 1] }))
}
export function heading(mask) {
  const match = /^ {0,3}(#{1,6})[ \t]+(\S.*)$/u.exec(mask)
  if (!match) return
  return {
    level: match[1].length,
    text: match[2]
      .trimEnd()
      .replace(/[ \t]+#+$/u, '')
      .trim(),
  }
}
export function links(mask) {
  const hits = []
  for (const m of mask.matchAll(
    /\[[^[\]\r\n]{0,512}\]\(\s*([^\s()]{1,1024})(?:\s+"[^"]{0,512}")?\s*\)/gu,
  ))
    if (!escaped(mask, m.index)) hits.push(m[1].replace(/^<|>$/gu, ''))
  return hits
}

import { report, resolveLink, problem } from './kit.js'
import { markdown, escaped } from './md-lines.js'

const normalize = (s) => s.trim().replace(/\s+/gu, ' ').toLowerCase()
function destination(source, doc) {
  const match = /^(<[^<>\x00-\x1f]+>|[^\s<>]+)(?:[ \t]+("[^"]*"|'[^']*'|\([^()]*\)))?$/u.exec(
    source.trim(),
  )
  if (!match || source.length > 900 || /[\x00-\x08\x0b-\x1f\u202a-\u202e\u2066-\u2069]/u.test(source))
    return null
  const bare = match[1][0] === '<' ? match[1].slice(1, -1) : match[1]
  if (!bare || bare.includes('\\') || bare.startsWith('#')) return null
  try {
    resolveLink(doc, bare.split(/[?#]/u, 1)[0])
  } catch {
    return null
  }
  const path = /[\s()]/u.test(bare) ? '<' + bare + '>' : bare
  return path + (match[2] ? ' ' + match[2] : '')
}
export function create() {
  return async ({ files, arg }) => {
    const defs = new Map(),
      conflict = new Set(),
      refs = []
    for (const { text, n, opening } of markdown(await files.text(arg))) {
      if (opening) continue
      const definition = /^ {0,3}\[([^\[\]\x01]{1,512})\]:[ \t]*(.*)$/u.exec(text)
      if (definition) {
        const key = normalize(definition[1])
        const target = definition[2].trim()
        if (defs.has(key) && defs.get(key) !== target) conflict.add(key)
        defs.set(key, target)
        continue
      }
      for (const m of text.matchAll(/!\[([^\[\]\x01]{0,512})\](?:\[([^\[\]\x01]{0,512})\])?/gu)) {
        if (escaped(text, m.index) || text[m.index + m[0].length] === '(') continue
        if (refs.length >= 4000)
          problem('Use up to 4,000 image references.', '一次最多检查 4,000 个图片引用。')
        refs.push({ n, key: normalize(m[2] || m[1]), alt: m[1] })
      }
    }
    let count = 0,
      missing = 0,
      skipped = 0,
      ambiguous = 0,
      chars = 0
    const rows = []
    for (const { n, key, alt } of refs) {
      let row
      if (conflict.has(key)) {
        ambiguous++
        row = ['Conflicting definitions', '定义冲突']
      } else if (!defs.has(key)) {
        missing++
        row = ['Undefined reference', '未定义引用']
      } else {
        const link = destination(defs.get(key), arg)
        if (!link || /[\x00-\x1f<>\\\u202a-\u202e\u2066-\u2069]/u.test(alt)) {
          skipped++
          row = ['Skipped · external, unsafe or unsupported', '已跳过 · 外链、越界或复杂写法']
        } else {
          const result = '![' + alt + '](' + link + ')'
          count++
          row = [result, result]
        }
      }
      chars += row[0].length + 20
      if (chars <= 9500 && rows.length < 24) rows.push(row.map((s) => 'L' + n + ' · ' + s))
    }
    if (rows.length < refs.length)
      rows.push(['Shorten the excerpt to see all suggestions.', '缩小输入片段可查看余下建议。'])
    const summary = [
      'Undefined ' + missing + ' · conflicting ' + ambiguous + ' · skipped ' + skipped,
      '未定义 ' + missing + ' · 冲突 ' + ambiguous + ' · 跳过 ' + skipped,
    ]
    return report(
      [count + ' conversions · local references', count + ' 项可转换 · 本地引用'],
      [summary, ...rows],
    )
  }
}

import { clean, limited, MiB, parts, smaller } from './limits.js'
import { changes } from './changes.js'
// Segment matching is bounded and does not treat user patterns as regular expressions.
function segment(glob, name, work) {
  let g = 0,
    i = 0,
    star = -1,
    retry = 0
  while (i < name.length) {
    if (--work.steps < 0) smaller()
    if (glob[g] === '*') {
      star = g++
      retry = i
    } else if (glob[g] === '?' || glob[g] === name[i]) {
      g++
      i++
    } else if (star >= 0) {
      g = star + 1
      i = ++retry
    } else return false
  }
  while (glob[g] === '*') g++
  return g === glob.length
}
function match(pattern, path, work) {
  const names = path.split('/'),
    anchored = pattern.startsWith('/')
  const dir = pattern.endsWith('/')
  const parts = pattern.replace(/^\//u, '').replace(/\/$/u, '').split('/')
  if (!anchored && parts.length === 1) parts.unshift('**')
  if (dir) parts.push('*', '**')
  if (parts.length > 80 || names.length > 128) smaller()
  let states = new Set([0])
  for (const part of parts) {
    const next = new Set()
    for (const i of states) {
      if (--work.steps < 0) smaller()
      if (part === '**') {
        for (let j = i; j <= names.length; j++) next.add(j)
        break
      }
      if (i < names.length && segment(part, names[i], work)) next.add(i + 1)
    }
    if (!next.size) return false
    states = next
  }
  return states.has(names.length)
}
export function create() {
  return async ({ files, arg }) => {
    const [owner, patch] = parts(arg, 2),
      text = await files.text(owner, MiB / 4)
    const entries = await changes(files, patch),
      rules = [],
      invalid = []
    for (const [i, line] of text.split(/\r?\n/u).entries()) {
      const raw = line.replace(/(?:^|\s)#.*$/u, '').trim()
      if (!raw) continue
      const [pattern, ...owners] = raw.split(/\s+/u)
      if (
        pattern.startsWith('!') ||
        /[\[\]\\]|\/\/|(?:^|[^/])\*\*|\*\*[^/]/u.test(pattern) ||
        pattern === '/' ||
        owners.some((x) => !/^@[\w.-]+(?:\/[\w.-]+)?$|^[^@\s]+@[^@\s]+$/u.test(x))
      ) {
        invalid.push(i + 1)
        continue
      }
      rules.push({ n: i + 1, pattern, owners })
    }
    if (entries.length * rules.length > 500000) smaller()
    const rows = [],
      budget = { steps: 8e6 }
    let uncovered = 0,
      uncertain = 0
    for (const f of entries) {
      const name = clean(f.name, 180)
      let winner
      for (let i = rules.length - 1; i >= 0; i--)
        if (match(rules[i].pattern, f.name, budget)) {
          winner = rules[i]
          break
        }
      if (invalid.at(-1) > (winner?.n ?? 0)) {
        uncertain++
        rows.push([
          name + ' · review unsupported rule L' + invalid.at(-1),
          name + ' · 请人工核对不支持的规则 L' + invalid.at(-1),
        ])
        continue
      }
      if (!winner) {
        uncovered++
        rows.push([name + ' · unmatched', name + ' · 未命中'])
        continue
      }
      const prefix = name + ' · L' + winner.n + ' · '
      if (!winner.owners.length) {
        uncovered++
        rows.push([prefix + 'cleared', prefix + '负责人已清空'])
        continue
      }
      const text = prefix + clean(winner.owners.join(' '), 170)
      rows.push([text, text])
    }
    if (invalid.length)
      rows.unshift([
        'Unsupported rules · ' + invalid.slice(0, 20).join(', '),
        '不支持的规则行 · ' + invalid.slice(0, 20).join(', '),
      ])
    return limited(
      [
        entries.length +
          ' files · uncovered ' +
          uncovered +
          ' · unsupported or uncertain ' +
          uncertain,
        entries.length + ' 个文件 · 无负责人 ' + uncovered + ' · 需人工判断 ' + uncertain,
      ],
      rows,
    )
  }
}

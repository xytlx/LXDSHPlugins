import { clean, problem, report, segments } from './kit.js'
function tokens(s) {
  const named = [],
    ordered = []
  // Match numbered placeholders independently of the source language's order.
  for (const m of s.matchAll(
    /\{\{ *([\w.-]+) *\}\}|\{([\w.-]+)\}|%%|%(?:(\d{1,5})\$)?[-+#0 ]{0,6}\d{0,6}(?:\.\d{1,6})?([sdifucxXoeEgG])/gu,
  )) {
    if (m[0] === '%%') continue
    if (m[1]) named.push('{{' + m[1] + '}}')
    else if (m[2]) named.push('{' + m[2] + '}')
    else if (m[3]) named.push(m[3] + '$' + m[4])
    else ordered.push(m[4])
  }
  return JSON.stringify([named.sort(), ordered])
}
function parse(s) {
  let data
  try {
    data = JSON.parse(s)
  } catch {
    problem('Both files must be valid UTF-8 JSON.', '请提供两份有效的 UTF-8 JSON 文件。')
  }
  if (!data || typeof data !== 'object')
    problem('Use a JSON object or array as the root.', '请使用 JSON 对象或数组作为根节点。')
  return data
}
const kind = (v) => (v === null ? 'null' : Array.isArray(v) ? 'array' : typeof v)
const key = (s) => s.replaceAll('~', '~0').replaceAll('/', '~1')
const issues = [
  ['Missing key', '缺键'],
  ['Extra key', '多余键'],
  ['Type', '类型不同'],
  ['Blank', '空字符串'],
  ['Placeholders', '占位符差异'],
]
export function create() {
  return async ({ files, arg }) => {
    const [a, b] = segments(arg, 2)
    if (!b)
      problem(
        'Enter the reference and translated files separated by |.',
        '请用 | 分隔基准和译文文件。',
      )
    const before = parse(await files.text(a)),
      after = parse(await files.text(b))
    let count = 0,
      seen = 0
    const counts = issues.map(() => 0),
      rows = []
    function add(n, path) {
      count++
      counts[n]++
      if (rows.length < 36)
        rows.push(issues[n].map((label) => label + ' · ' + clean(path || '/', 152)))
    }
    function visit(x, y, path, depth) {
      if (depth > 64 || ++seen > 60000 || path.length > 4096)
        problem(
          'Reduce JSON size or nesting (up to 60,000 entries and 64 levels).',
          '请缩减 JSON 规模或层级，最多 60,000 项、64 层。',
        )
      if (x === undefined) return add(1, path)
      if (y === undefined) return add(0, path)
      if (kind(x) !== kind(y)) return add(2, path)
      if (typeof x === 'string') {
        if (!y.trim() || !x.trim()) add(3, path)
        if (tokens(x) !== tokens(y)) add(4, path)
      } else if (x && typeof x === 'object') {
        const keys = new Set([...Object.keys(x), ...Object.keys(y)])
        for (const k of keys)
          visit(
            Object.hasOwn(x, k) ? x[k] : undefined,
            Object.hasOwn(y, k) ? y[k] : undefined,
            path + '/' + key(k),
            depth + 1,
          )
      }
    }
    visit(before, after, '', 0)
    if (count > rows.length) rows.push(['Showing the first 36 differences.', '仅显示前 36 项。'])
    rows.unshift([0, 1].map((k) => counts.map((c, i) => issues[i][k] + ' ' + c).join(' · ')))
    return report(
      [count + ' findings · reference → translation', count + ' 项提示 · 基准 → 译文'],
      rows,
    )
  }
}

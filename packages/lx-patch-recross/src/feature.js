import { parseDiff } from './diff.js'
import { clean, report, problem, segments } from './kit.js'

// Keep the line positions independent of the amount of context in each diff.
function changes(file) {
  const edits = [],
    positions = []
  for (const h of file.hunks) {
    let left = h.from,
      right = h.to
    for (const line of h.body) {
      if (line[0] !== ' ') positions.push(line[0] === '-' ? left : right)
      if (line[0] !== '+') left++
      if (line[0] !== '-') right++
    }
    edits.push(...h.edits)
  }
  return [edits, positions]
}
const same = (a, b) => a.length === b.length && a.every((v, i) => b[i] === v)
const states = [
  ['Not comparable', '无法比较'],
  ['Changed', '实质变化'],
  ['Added', '新增'],
  ['Withdrawn', '撤回'],
  ['Moved', '仅位置变化'],
  ['Unchanged', '未变化'],
]
function compare(a, b) {
  if ([a, b].some((v) => v && (v.unsupported || !v.hunks.length))) return 0
  if (!a) return 2
  if (!b) return 3
  const [before, from] = changes(a),
    [after, to] = changes(b)
  if (a.before !== b.before || a.after !== b.after || !same(before, after)) return 1
  return same(from, to) ? 5 : 4
}
export function create() {
  return async ({ files, arg }) => {
    const [a, b] = segments(arg, 2)
    if (!b) problem('Enter two patch file names separated by |.', '请用 | 分隔两份补丁文件名。')
    const one = parseDiff(await files.text(a)),
      two = parseDiff(await files.text(b))
    const names = new Set([...one.keys(), ...two.keys()])
    const groups = states.map(() => [])
    for (const name of names) groups[compare(one.get(name), two.get(name))].push(name)
    const rows = []
    for (const [i, entries] of groups.entries())
      for (const name of entries.slice(0, 10))
        rows.push(states[i].map((label) => label + ' · ' + clean(name, 144)))
    if (names.size > rows.length) rows.push(['First 10 per group.', '每组最多展示前 10 项。'])
    const counts = [0, 1].map((k) => groups.map((g, i) => states[i][k] + ' ' + g.length).join(' · '))
    return report(
      [names.size + ' paths compared', '已核对 ' + names.size + ' 个路径'],
      [counts, ...rows],
    )
  }
}

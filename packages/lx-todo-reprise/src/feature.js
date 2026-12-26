import { history } from './history.js'
import { problem, report } from './kit.js'
const states = ['pending', 'in_progress', 'completed']
function entries(v) {
  if (
    !Array.isArray(v) ||
    v.length > 2000 ||
    v.some(
      (x) =>
        !states.includes(x?.status) ||
        typeof x.content !== 'string' ||
        !x.content.trim() ||
        x.content.length > 4096,
    )
  )
    problem(
      'Unexpected task list. Check its size and status fields.',
      '清单格式异常，请检查长度与状态字段。',
    )
  return v.map((x, i) => ({ ...x, n: '#' + (i + 1) }))
}
export const create = history((events) => {
  const snapshots = events.filter((e) => e.type === 'todo/write').slice(-2)
  if (snapshots.length !== 2)
    return report([
      'Two snapshots needed. Review again after the next list update.',
      '需有两次待办写入。请在清单更新后重试。',
    ])
  const before = entries(snapshots[0].d.todos),
    after = entries(snapshots[1].d.todos)
  const groups = new Map()
  for (const [i, list] of [before, after].entries())
    for (const row of list) {
      if (!groups.has(row.content)) groups.set(row.content, [[], []])
      groups.get(row.content)[i].push(row)
    }
  const rows = []
  let dup = 0
  const add = (en, zh, tail) => rows.push([en + ' · ' + tail, zh + ' · ' + tail])
  for (const [a, b] of groups.values()) {
    if (a.length > 1 || b.length > 1) dup++
    // Pair unchanged states first, then remaining occurrences in input order.
    const queues = new Map(states.map((s) => [s, b.filter((v) => v.status === s).reverse()]))
    for (const old of a) {
      const match = queues.get(old.status).pop()
      if (match) {
        match.taken = true
        old.next = match
      }
    }
    const rest = b.filter((x) => !x.taken).reverse()
    for (const old of a) {
      const next = old.next || rest.pop()
      if (!next) {
        add('Missing', '消失', old.n)
        continue
      }
      const pair = old.n + ' → ' + next.n
      if (old.status === next.status) {
        if (old.status === 'in_progress') add('Still in progress', '仍在进行', pair)
      } else if (old.status === 'completed') add('Reopened', '重新打开', pair)
      else if (next.status === 'completed') add('Completed', '完成', pair)
      else if (next.status === 'pending') add('Back to pending', '回到待办', pair)
      else add('Started', '开始', pair)
    }
    for (const next of rest.reverse()) add('Added', '新增', next.n)
  }
  const range = '@' + snapshots[0].seq + ' → @' + snapshots[1].seq
  return report(
    [range + ' · ' + rows.length + ' items to review', range + ' · ' + rows.length + ' 项可核对'],
    [
      [
        'Duplicate groups ' + dup + ' · match exact wording, then status. Renames may appear twice.',
        '同文重复 ' + dup + ' 组 · 按原文和状态配对。改名可能显示为一增一减。',
      ],
      ...rows,
    ],
  )
})

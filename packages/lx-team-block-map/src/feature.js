import { history, natural, validId } from './history.js'
import { problem, report } from './kit.js'
const states = ['completed', 'deleted', 'in_progress', 'pending']
const key = (team, id) => JSON.stringify([team, id])
export const create = history((events) => {
  const tasks = new Map()
  let invalid = 0,
    links = 0
  for (const { type, d, seq } of events) {
    if (type !== 'team/task') continue
    const t = d.task
    if (
      d.version !== 2 ||
      !validId(d.teamId) ||
      !validId(t?.id) ||
      !states.includes(t.status) ||
      !natural(t.revision) ||
      !Array.isArray(t.blockedBy) ||
      t.blockedBy.length > 1000 ||
      !t.blockedBy.every(validId)
    ) {
      invalid++
      continue
    }
    const id = key(d.teamId, t.id)
    const old = tasks.get(id)
    if (old && old.rev > t.revision) continue
    links += t.blockedBy.length
    if (links > 16000 || tasks.size >= 1000)
      problem('Team graph too large for this check.', '任务依赖过多，无法在本次检查中核对。')
    tasks.set(id, {
      id,
      rev: t.revision,
      seq,
      status: t.status,
      deps: [...new Set(t.blockedBy)].map((x) => key(d.teamId, x)),
    })
  }
  if (!tasks.size)
    return report(
      invalid
        ? ['No valid team snapshots.', '未见有效团队快照。']
        : ['No team tasks here.', '范围内未见团队任务。'],
    )
  const rows = []
  let ready = 0,
    blocked = 0,
    active = 0,
    visits = 0
  // Search each active root, preserving the first path to the deepest blocker.
  // Avoid recursion and cap work even for cyclic, densely connected snapshots.
  const inspect = (root) => {
    const stack = [{ task: root, idx: 0 }],
      seen = new Set(),
      path = new Set([root.id])
    let longest, missing
    const trace = (next) =>
      [...stack.slice(1).map((x) => x.task), ...(next ? [next] : [])].map((t) => '@' + t.seq)
    while (stack.length) {
      if (++visits > 2000000)
        problem('Too many dependency paths. Check a smaller team.', '依赖路径过多，请缩小团队规模。')
      const f = stack.at(-1)
      if (f.idx >= f.task.deps.length) {
        if (stack.length > 1 && (!longest || stack.length > longest.length + 1)) longest = trace()
        seen.add(f.task.id)
        path.delete(f.task.id)
        stack.pop()
        continue
      }
      const id = f.task.deps[f.idx++],
        next = tasks.get(id)
      if (!next || next.status === 'deleted') {
        missing ??= [...trace(), '?']
        continue
      }
      if (next.status === 'completed' || seen.has(id)) continue
      if (path.has(id)) return ['cycle', '循环', trace(next)]
      stack.push({ task: next, idx: 0 })
      path.add(id)
    }
    if (missing) return ['missing', '缺少前置', missing]
    if (longest) return ['blocked', '被阻塞', longest]
    return root.status === 'in_progress' ? ['in progress', '进行中', []] : ['ready', '可开始', []]
  }
  for (const t of tasks.values()) {
    if (t.status === 'completed' || t.status === 'deleted') continue
    const [en, zh, trace] = inspect(t)
    if (en === 'ready') ready++
    else if (en === 'in progress') active++
    else blocked++
    const p = '@' + t.seq + ' · ',
      s = trace.length
        ? ' · ' +
          (trace.length > 8 ? [...trace.slice(0, 4), '…', ...trace.slice(-3)] : trace).join(' → ')
        : ''
    rows.push([p + en + s, p + zh + s])
  }
  rows.unshift([
    'Latest visible revisions only · skipped ' + invalid + ' · @ refers to an event.',
    '仅核对可见的最新修订 · 跳过 ' + invalid + ' 项 · @ 表示事件序号。',
  ])
  return report(
    [
      ready + ' ready · ' + active + ' in progress · ' + blocked + ' blocked',
      '可开始 ' + ready + ' · 进行中 ' + active + ' · 受阻 ' + blocked,
    ],
    rows,
  )
})

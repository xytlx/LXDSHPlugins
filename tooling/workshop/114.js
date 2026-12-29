export async function solve(d, h) {
  const { row, need, list, text, tr, file, size, ok, path } = h
  const groups = new Map(),
    todo = []
  for (const e of list(d.events)) {
    const key = JSON.stringify([e.id, e.at])
    if (!groups.has(key)) groups.set(key, [])
    groups.get(key).push(e)
  }
  for (const [k, group] of groups) {
    const e = group[0]
    const code =
      typeof e.id !== 'string' || !e.id.trim() || typeof e.at !== 'string' || !e.at.trim()
        ? 'unknown'
        : group.some((x) => x.status === 'ok')
          ? 'done'
          : group.some((x) => x.sideEffect !== false)
            ? 'review'
            : group.every((x) => x.status === 'failed-before')
              ? 'retry'
              : 'unknown'
    row(code, e.id || '—', e.at || '—')
    if (code === 'retry') todo.push({ id: e.id, at: e.at, confirm: true })
  }
  file('retry.json', todo)
}

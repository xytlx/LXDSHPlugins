export async function solve(d, h) {
  const { row, need, list, text, tr, file, size, ok, path } = h
  const items = new Map(),
    remain = []
  for (const u of list(d.updates)) {
    const id = text(u.id)
    text(u.want)
    const previous = items.get(id)
    items.set(id, previous && previous.want !== u.want ? { id, conflict: true } : u)
  }
  for (const [id, v] of items) {
    const code = v.conflict
      ? 'conflict'
      : v.loaded === v.want
        ? 'active'
        : !v.source
          ? 'unknown'
          : v.error === 'bundle-in-use'
            ? 'busy'
            : v.installed === v.want
              ? 'restart'
              : v.installed === null
                ? 'missing'
                : 'retry'
    row(code, id, (v.loaded || '—') + ' → ' + (v.want || '—'))
    if (code !== 'active')
      remain.push({
        id,
        status: code,
        want: v.want,
        source: v.source,
        rollback: v.previous,
        loaded: v.loaded,
      })
  }
  file('remaining.json', remain)
}

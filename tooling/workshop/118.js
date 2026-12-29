export async function solve(d, h) {
  const { row, need, list, text, tr, file, size, ok, path } = h
  const match = new Map(),
    assigned = []
  const key = (x) => JSON.stringify([text(x.base), x.path ?? '', text(x.patch)])
  for (const v of list(d.evidence)) {
    if (!v.path || !v.base || !v.patch || !v.session) continue
    const k = key(v)
    if (!match.has(k)) match.set(k, new Set())
    match.get(k).add(text(v.session))
  }
  const freq = new Map()
  for (const x of list(d.diff))
    if (x.path && x.base && x.patch) freq.set(key(x), (freq.get(key(x)) || 0) + 1)
  for (const x of d.diff) {
    const k = x.path && x.base && x.patch ? key(x) : '',
      hits = [...(match.get(k) || [])]
    const code = !hits.length
      ? 'unknown'
      : hits.length === 1 && freq.get(k) === 1
        ? 'assigned'
        : 'overlap'
    row(code, text(x.id), hits.join(' + ') || '—')
    if (code === 'assigned')
      assigned.push({ id: x.id, path: x.path, session: hits[0], base: x.base })
  }
  file('assigned.json', assigned)
  file(
    'review.json',
    Object.groupBy(assigned, (x) => x.session),
  )
}

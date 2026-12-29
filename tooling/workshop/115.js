export async function solve(d, h) {
  const { row, need, list, text, tr, file, size, ok, path } = h
  const target = new Map(),
    groups = new Map(),
    copy = []
  const fold = (p) => path(p).normalize('NFC').toLowerCase()
  need(ok(d.target))
  for (const [p, id] of Object.entries(d.target)) {
    const k = fold(p)
    need(!target.has(k))
    target.set(k, [path(p), text(id)])
  }
  for (const s of list(d.sources)) {
    need(ok(s.files))
    for (const [p, id] of Object.entries(s.files)) {
      const k = fold(p)
      if (!groups.has(k)) groups.set(k, [])
      groups.get(k).push({ root: text(s.root), path: path(p), digest: text(id) })
    }
  }
  for (const [k, group] of groups) {
    const f = group[0],
      t = target.get(k)
    const code =
      group.some((a) => f.path !== a.path) || (t && t[0] !== f.path)
        ? 'collision'
        : group.some((a) => a.digest !== f.digest) || (t && t[1] !== f.digest)
          ? 'conflict'
          : t || group.length > 1
            ? 'same'
            : 'copy'
    row(code, f.path, group.map((x) => x.root).join(' + '))
    if (code === 'copy') copy.push(f)
  }
  file('copy.json', copy)
  file('evidence.json', { sources: d.sources, target: d.target })
}

export async function solve(d, h) {
  const { row, need, list, text, tr, file, size, ok, path } = h
  need(
    d.independent === true && ok(d.original) && ok(d.backup),
    'Confirm a separate backup first.',
    '请先确认备份来自独立位置。',
  )
  const parse = (o) => {
    const m = new Map()
    for (const [k, v] of Object.entries(o)) {
      const f = path(k)
      need(!m.has(f))
      m.set(f, text(v))
    }
    return m
  }
  const a = parse(d.original),
    b = parse(d.backup)
  need(a.size)
  for (const [f, v] of a)
    row(!b.has(f) ? 'missing' : b.get(f) === v ? 'verified' : 'changed', f, b.get(f) ?? '—')
  for (const f of b.keys()) if (!a.has(f)) row('extra', f)
  file('restore-check.json', {
    basis: d.trial ? 'sandbox-readback' : 'manifest',
    original: Object.fromEntries(a),
    backup: Object.fromEntries(b),
  })
}

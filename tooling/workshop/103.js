export async function solve(d, h) {
  const { row, need, list, text, tr, file, size, ok, path } = h
  const canonical = (v) =>
    Array.isArray(v)
      ? v.map(canonical)
      : ok(v)
        ? Object.fromEntries(
            Object.keys(v)
              .sort()
              .map((k) => [k, canonical(v[k])]),
          )
        : v
  const eq = (a, b) => JSON.stringify(canonical(a)) === JSON.stringify(canonical(b))
  function indexed(x) {
    if (!Array.isArray(x)) {
      need(ok(x))
      return x
    }
    const m = Object.create(null)
    for (const v of x) {
      const id = text(v.id)
      need(!(id in m), 'Duplicate item ID.', '存在重复标识。')
      m[id] = v
    }
    return m
  }
  const b = indexed(d.base),
    m = indexed(d.mine),
    n = indexed(d.next),
    out = Object.create(null),
    conflicts = []
  for (const key of new Set([...Object.keys(n), ...Object.keys(m), ...Object.keys(b)])) {
    const val = (obj) => (Object.hasOwn(obj, key) ? obj[key] : undefined)
    const old = val(b),
      user = val(m),
      next = val(n)
    const cautious = (v) =>
      (ok(v) &&
        Object.keys(v).some(
          (k) =>
            /^(scripts?|commands?|exec|shell|hooks?|order|__proto__|constructor|prototype)$/i.test(
              k,
            ) || cautious(v[k]),
        )) ||
      (Array.isArray(v) && v.some(cautious))
    if (cautious({ [key]: [old, user, next] })) {
      conflicts.push({ key, old, user, next, manual: true })
      row('review', key, tr('Manual migration', '仅限人工迁移'))
      continue
    }
    const take = eq(user, old),
      conflict = !take && !eq(next, old) && !eq(user, next)
    const v = take ? next : user
    if (v !== undefined) out[key] = v
    if (conflict) conflicts.push({ key, old, user, next })
    row(
      conflict ? 'conflict' : v === undefined ? 'removed' : take ? 'upstream' : 'kept',
      key,
      conflict ? tr('Local draft kept', '保留本地草稿') : '',
    )
  }
  file('candidate.json', out)
  file('conflicts.json', conflicts)
}

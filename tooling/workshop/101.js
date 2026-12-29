export async function solve(d, h) {
  const { row, need, list, text, tr, file, size, ok, path } = h
  const aliases = new Map()
  const read = (values) => {
    const map = new Map()
    for (const item of list(values?.plugins ?? values)) {
      const repo = item.repository,
        key =
          item.url ??
          (repo?.url && repo.directory ? repo.url + '/tree/main/' + repo.directory : null)
      if (!key && !item.name) continue
      const id = text(key ?? aliases.get(item.name) ?? 'package/' + text(item.name))
        .replace(
          /^https:\/\/github\.com\/([^/]+\/[^/]+)\/tree\/[^/]+\//i,
          (_, owner) => owner.toLowerCase() + '/',
        )
        .replace(/\/$/, '')
      if (key && item.name)
        aliases.set(item.name, aliases.has(item.name) && aliases.get(item.name) !== id ? null : id)
      const v = item.versions?.[0]?.version ?? item.version
      const value = {
        version: v || null,
        tarball: item.tarball || null,
        name: item.name ?? null,
        observed: item.updatedAt ?? item.versions?.[0]?.publishTimestamp ?? null,
        merged: item.mergedAt ?? null,
      }
      map.set(id, map.has(id) ? null : value)
    }
    return map
  }
  const a = read(d.expected),
    b = read(d.actual),
    report = []
  const prefix = (d.prefix || '').toLowerCase()
  for (const id of new Set([...a.keys(), ...b.keys()])) {
    if (!id.toLowerCase().includes(prefix)) continue
    const ref = a.get(id),
      now = b.get(id)
    const code =
      ref === null || now === null
        ? 'duplicate'
        : !ref
          ? 'extra'
          : !now
            ? 'missing'
            : ['tarball', 'version', 'name'].some((k) => ref[k] && now[k] && ref[k] !== now[k])
              ? 'stale'
              : ['tarball', 'version'].some((k) => ref[k] && now[k])
                ? 'verified'
                : 'present'
    row(
      code,
      id,
      code === 'stale' ? (now.tarball || now.version) + ' → ' + (ref.tarball || ref.version) : '',
    )
    if (!['present', 'verified'].includes(code))
      report.push({ id, code, expected: ref, actual: now })
  }
  file('catalog-diff.json', report)
}

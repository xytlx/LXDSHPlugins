export async function solve(d, h) {
  const { row, need, list, text, tr, file, size, ok, path } = h
  const parse = (s) => {
    const m =
      /^v?(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-([a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*))?(?:\+[a-zA-Z0-9.-]+)?$/.exec(
        s,
      )
    return (
      m &&
      m.slice(1, 4).every((x) => Number.isSafeInteger(+x)) &&
      !m[4]
        ?.split('.')
        .some((x) => /^0\d+$/.test(x) || (/^\d+$/.test(x) && !Number.isSafeInteger(+x))) && {
        core: m.slice(1, 4).map(Number),
        pre: m[4]?.split('.') || [],
      }
    )
  }
  const compare = (a, b) => {
    for (let i = 0; i < 3; i++) if (a.core[i] !== b.core[i]) return a.core[i] - b.core[i]
    if (!a.pre.length || !b.pre.length) return b.pre.length - a.pre.length
    for (let i = 0; i < Math.min(a.pre.length, b.pre.length); i++) {
      const x = a.pre[i],
        y = b.pre[i]
      if (x === y) continue
      const nx = /^\d+$/.test(x),
        ny = /^\d+$/.test(y)
      return nx && ny ? Number(x) - Number(y) : nx ? -1 : ny ? 1 : x < y ? -1 : 1
    }
    return a.pre.length - b.pre.length
  }
  function accepts(host, spec) {
    if (typeof spec !== 'string' || !spec.trim()) return null
    let unknown = false
    for (const group of spec.split('||')) {
      let explicit = !host.pre.length
      const match = group
        .trim()
        .split(/\s+/)
        .every((token) => {
          if (token === '*') return true
          const [, op, v] = /^(>=|<=|>|<|=|~|\^)?(.+)$/.exec(token) || []
          const ref = parse(v)
          if (!ref) {
            unknown = true
            return false
          }
          if (ref.pre.length && String(ref.core) === String(host.core)) explicit = true
          const c = compare(host, ref)
          if (op === '~' || op === '^') {
            const i = op === '~' ? 1 : ref.core[0] ? 0 : ref.core[1] ? 1 : 2
            return c >= 0 && host.core.slice(0, i + 1).every((n, j) => n === ref.core[j])
          }
          return op === '>='
            ? c >= 0
            : op === '<='
              ? c <= 0
              : op === '>'
                ? c > 0
                : op === '<'
                  ? c < 0
                  : c === 0
        })
      if (match && explicit) return true
    }
    return unknown ? null : false
  }
  const hosts = list(d.hosts).map(parse)
  need(hosts.length === 2 && hosts.every(Boolean))
  const sets = new Map(),
    choices = []
  for (const p of list(d.packages)) {
    const name = text(p.name),
      v = parse(p.version)
    need(v)
    if (!sets.has(name)) sets.set(name, [])
    sets.get(name).push({ v, p, matches: hosts.map((host) => accepts(host, p.engines?.dsh)) })
  }
  for (const [name, options] of sets) {
    options.sort((x, y) => compare(y.v, x.v))
    const shared = options.find((x) => x.matches.every(Boolean))
    const pick = hosts.map((_, i) => (shared || options.find((x) => x.matches[i]))?.p ?? null)
    const status = shared
      ? 'common'
      : pick.every(Boolean)
        ? 'split'
        : options.some((x) => x.matches.includes(null))
          ? 'unknown'
          : 'blocked'
    row(status, name, pick.map((p) => p?.version || '—').join(' / '))
    choices.push({
      name,
      status,
      hosts: d.hosts,
      pick: pick.map(
        (p) =>
          p && { version: p.version, source: p.tarball ?? p.url ?? null, range: p.engines.dsh },
      ),
    })
  }
  file('versions.json', choices)
}

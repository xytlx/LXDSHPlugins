export async function solve(d, h) {
  const { row, need, list, text, tr, file, size, ok, path } = h
  for (const v of list(d.paths)) {
    const name = path(v.path)
    const rule = String(v.rule || '')
    const active = rule && !/^!|:\d+:!/.test(rule) && v.negated !== true
    const code =
      v.exists === false
        ? v.before === true && !v.found
          ? 'deleted'
          : 'unknown'
        : v.exists !== true
          ? 'unknown'
          : v.found
            ? 'found'
            : active && v.tracked !== true
              ? 'ignored'
              : 'unseen'
    row(code, name, rule || '—')
  }
}

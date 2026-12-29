export async function solve(d, h) {
  const { row, need, list, text, tr, file, size, ok, path } = h
  const lines = (s) => s.replace(/\r\n?/g, '\n').split('\n')
  const before = lines(text(d.text)),
    after = lines(text(d.current))
  const { from, to } = d
  need([from, to].every(Number.isSafeInteger) && from >= 1 && to >= from && to <= before.length)
  const ref = path(d.path),
    needle = text(before.slice(from - 1, to).join('\n'))
  const source = '\n' + after.join('\n') + '\n',
    target = '\n' + needle + '\n'
  let n = 0,
    index = -1
  const hits = []
  for (let i = 0; i < after.length; i++) {
    if (after[i] === before[from - 1] && source.startsWith(target, n)) {
      index = i + 1
      hits.push(index)
      if (hits.length > 1000) break
    }
    n += after[i].length + 1
  }
  file('anchor.json', {
    path: ref,
    from,
    to,
    needle,
    left: before.slice(Math.max(0, from - 3), from - 1),
    right: before.slice(to, to + 2),
    hits,
  })
  if (d.choice != null) {
    need(hits.includes(d.choice))
    index = d.choice
    hits.splice(0, hits.length, index)
  }
  row(
    !hits.length ? 'missing' : hits.length > 1 ? 'ambiguous' : 'matched',
    ref,
    hits.join(', ') || '—',
  )
  if (hits.length === 1) {
    file(
      'citation.md',
      '@' +
        ref +
        ':' +
        index +
        '-' +
        (index + to - from) +
        '\n' +
        needle
          .split('\n')
          .map((v) => '> ' + v)
          .join('\n'),
    )
    return { start: index }
  }
}

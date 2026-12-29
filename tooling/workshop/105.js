export async function solve(d, h) {
  const { row, need, list, text, tr, file, size, ok, path } = h
  let bytes = 0,
    seconds = 0,
    latest = -Infinity
  const spans = [],
    bars = [],
    details = []
  for (const s of list(d.servers)) {
    const id = text(s.id)
    const n = [s.description, s.catalog, s.definitions].map((x) =>
      x == null ? null : size(typeof x === 'string' ? x : JSON.stringify(x)),
    )
    const hasTime = [s.start, s.end].every(Number.isFinite) && s.end >= s.start
    if (hasTime) spans.push([s.start, s.end])
    const sum = n.reduce((a, v) => a + (v || 0), 0)
    bytes += sum
    const known = n.some((x) => x !== null)
    if (known) bars.push([id, sum, 'B'])
    row(
      hasTime ? 'measured' : 'unknown',
      id,
      (hasTime ? (s.end - s.start).toFixed(2) : '—') +
        ' s · ' +
        n.map((k) => k ?? '—').join(' / ') +
        ' B',
    )
    details.push({
      id,
      deferred: s.deferred,
      instructions: n[0],
      catalog: n[1],
      definitions: n[2],
      span: hasTime ? [s.start, s.end] : null,
    })
  }
  for (const [start, end] of spans.sort((x, y) => x[0] - y[0])) {
    seconds += Math.max(0, end - Math.max(start, latest))
    latest = Math.max(end, latest)
  }
  row(
    'total',
    tr('Combined intervals', '区间并集'),
    (spans.length ? seconds.toFixed(2) : '—') + ' s · ' + (bars.length ? bytes : '—') + ' B',
  )
  file('boot.json', {
    observedSeconds: spans.length ? seconds : null,
    bytes: bars.length ? bytes : null,
    details,
  })
  file(
    'retest.txt',
    tr(
      'Repeat with one service changed. Keep model, session and workload fixed. Compare elapsed union and each byte category. Missing fields are unknown.',
      '每次只修改一个服务，保持模型、会话与工作量相同，复测启动区间并集及每类字节。缺项不能算零。',
    ),
  )
  return { seconds, bytes, bars }
}

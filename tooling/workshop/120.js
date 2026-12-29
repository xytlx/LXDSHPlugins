export async function solve(d, h) {
  const { row, need, list, text, tr, file, size, ok, path } = h
  const last = new Map(),
    blocks = [],
    seen = new Set()
  let total = 0,
    covered = 0,
    tokens = 0,
    peak = 0
  for (const e of list(d.events)) {
    const key = JSON.stringify([text(e.session), text(e.kind)]),
      id = JSON.stringify([key, text(e.id)])
    if (seen.has(id)) continue
    seen.add(id)
    if (!e.error || !e.input) {
      last.delete(key)
      continue
    }
    let b = last.get(key)
    if (!b || b.error !== e.error || b.input !== e.input) {
      b = {
        session: e.session,
        kind: e.kind,
        error: e.error,
        input: e.input,
        first: e.at ?? e.id,
        n: 0,
        known: 0,
        tokens: 0,
      }
      last.set(key, b)
      blocks.push(b)
    }
    total++
    peak = Math.max(peak, ++b.n)
    if (Number.isSafeInteger(e.tokens) && e.tokens >= 0) {
      covered++
      b.known++
      tokens += e.tokens
      b.tokens += e.tokens
    }
  }
  for (const b of blocks) {
    row(
      b.n > 1 ? 'repeat' : 'single',
      b.session + ' / ' + b.kind + ' · ' + b.error,
      b.n +
        ' × · ' +
        (b.known ? b.tokens : '—') +
        ' tokens · ' +
        b.known +
        '/' +
        b.n +
        ' · ' +
        b.first,
    )
    delete b.input
  }
  file('retry-review.json', { total, covered, tokens: covered ? tokens : null, peak, blocks })
  file(
    'checklist.txt',
    tr(
      'Check ownership, first failure, missing usage and side effects. Pause the affected job manually. Recheck one request before resuming.',
      '先核对任务归属、首次失败、用量缺失与外部副作用。手动暂停异常任务，复查一次请求后再决定是否恢复。',
    ),
  )
  return { tokens, covered, peak, bars: blocks.map((x) => [x.kind + ' · ' + x.error, x.n, '×']) }
}

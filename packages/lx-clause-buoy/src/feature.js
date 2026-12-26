import { history, message, textBudget, natural } from './history.js'
import { segments, report, problem } from './kit.js'
export const create = history((events, arg) => {
  const phrases = segments(arg, 8)
  if (phrases.some((s) => s.length > 160))
    problem('Use at most 160 characters per phrase.', '每条短语最多 160 个字符。')
  const summaries = events.filter((x) => x.type === 'compaction/summary').slice(-6)
  if (!summaries.length) return report(['No compaction summaries here yet.', '范围内暂无压缩摘要。'])
  const text = textBudget(),
    evidence = new Map(),
    timeline = phrases.map(() => []),
    bySeq = new Map(events.map((e) => [e.seq, e]))
  function flags(blocks) {
    const strings = text(blocks)
    return phrases.map((p) => strings.some((s) => s.includes(p)))
  }
  // A summary may be compressed again. Carry the original evidence only
  // through an explicitly shadowed replacement, never across unrelated ranges.
  for (const e of summaries) {
    const list = e.d.shadowedSeqs
    if (!Array.isArray(list) || list.length > 100000)
      problem('Summary membership is unavailable.', '摘要覆盖范围无法核实。')
    const original = phrases.map(() => false)
    for (const i of list) {
      if (!natural(i) || i >= e.seq) continue
      const entry = bySeq.get(i)
      if (!evidence.has(i) && entry?.type === 'user/message' && message(entry))
        evidence.set(i, flags(entry.d.content))
      const found = evidence.get(i)
      if (found)
        found.forEach((v, j) => {
          if (v) original[j] = true
        })
    }
    const hits = flags(e.d.summary)
    original.forEach((v, j) => {
      if (v) timeline[j].push([hits[j] ? 'kept' : 'absent', hits[j] ? '保留' : '未命中', e.seq])
    })
    const next = bySeq.get(e.seq + 1)
    if (
      next?.type === 'user/message' &&
      next.d.source?.kind === 'compact-checkpoint' &&
      next.d.source.compactionId === e.d.compactionId
    )
      evidence.set(next.seq, original)
  }
  const rows = timeline.map((items, i) => {
    const prefix = '#' + (i + 1) + ' · '
    const seq = items.length ? ' · ' + items.map((x) => '@' + x[2]).join(' → ') : ''
    return [
      prefix + (items.length ? items.map((x) => x[0]).join(' → ') : 'no original evidence') + seq,
      prefix + (items.length ? items.map((x) => x[1]).join(' → ') : '未见原文证据') + seq,
    ]
  })
  rows.push([
    'Literal matches only. Rewording can preserve meaning.',
    '仅核对字面命中，改写后仍可能保留原意。',
  ])
  return report(
    [
      'Phrase order · ' + summaries.length + ' recent summaries',
      '按输入顺序 · 最近 ' + summaries.length + ' 次摘要',
    ],
    rows,
  )
})

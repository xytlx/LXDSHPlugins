// DSH uses source.kind=schedule for both automation inputs and service notices.
// We can correlate nearby messages, not identify the scheduler or prove task success.
export function deliveries(events) {
  const records = []
  let batch = [],
    turn,
    seen = false
  const close = () => {
    batch = []
    turn = undefined
    seen = false
  }
  for (const { seq, type, d } of events) {
    if (type === 'user/message') {
      if (d.source?.kind !== 'schedule') {
        close()
        continue
      }
      if (seen) close()
      const row = { seq, models: new Set(), reply: false }
      records.push(row)
      batch.push(row)
      if (batch.length > 1) for (const entry of batch) entry.ambiguous = true
      continue
    }
    if (!batch.length) continue
    if (!['turn/start', 'turn/end', 'assistant/message'].includes(type)) continue
    if (turn !== undefined && turn !== d.turn) {
      close()
      continue
    }
    turn = d.turn
    if (type === 'turn/end') {
      for (const row of batch) row.end = d.reason?.kind
      close()
      continue
    }
    if (type !== 'assistant/message') continue
    seen = true
    const source = d.message?.source,
      blocks = d.message?.content
    const reply =
      !d.interrupted &&
      Array.isArray(blocks) &&
      blocks.some((x) => x?.type === 'text' && typeof x.text === 'string' && x.text.trim()) &&
      !blocks.some((x) => x?.type === 'tool-call' || x?.type === 'tool_call')
    for (const row of batch) {
      if (source?.kind === 'model' && typeof source.model === 'string' && source.model.trim())
        row.models.add(source.model)
      row.reply = reply
      row.last = seq
    }
  }
  return records
}
export const caution = [
  'Includes schedule notices. Temporal association alone does not prove task execution.',
  '包含计划通知。事件先后关系不能证明任务已执行。',
]

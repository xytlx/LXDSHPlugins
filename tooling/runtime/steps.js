import { natural } from './history.js'
function first(records) {
  if (!Array.isArray(records)) return
  for (const r of records) {
    if (!r) continue
    if (r.type === 'chunk') {
      const c = r.chunk
      if (
        (['text-delta', 'reasoning-delta'].includes(c?.type) &&
          typeof c.text === 'string' &&
          c.text.length) ||
        (c?.type === 'tool-call-delta' &&
          (c.name !== undefined ||
            (typeof c.argumentsDelta === 'string' && c.argumentsDelta.length)))
      )
        return r.time
      continue
    }
    const tool = r.type === 'tool-call-chunks'
    if (!tool && !['text-chunks', 'reasoning-chunks'].includes(r.type)) continue
    if (tool && r.name !== undefined) return r.time0
    const parts = tool ? r.args : r.texts
    if (!Array.isArray(parts) || !natural(r.time0)) return
    let t = r.time0
    for (const [i, part] of parts.entries()) {
      if (i > 0) {
        const gap = r.dt?.[i - 1]
        if (!natural(gap)) return
        t += gap
      }
      if (typeof part === 'string' && part.length) return t
    }
  }
}
export function steps(events, withTiming = true) {
  let open
  const rows = []
  for (const { type, time, d, seq } of events) {
    if (type === 'step/start') {
      open = { turn: d.turn, step: d.step, time }
      continue
    }
    if (type === 'step/end' || type === 'turn/end') {
      open = undefined
      continue
    }
    const match = open && d.turn === open.turn && d.step === open.step
    if (type === 'assistant/attempt' && match) {
      open.retry = true
      continue
    }
    if (type !== 'assistant/message') continue
    const start = match ? open.time : undefined,
      token = withTiming ? first(d.stream) : undefined
    const valid =
      natural(start) &&
      natural(token) &&
      natural(time) &&
      start <= token &&
      token <= time &&
      time <= 8640000000000000
    rows.push({
      label: '@' + seq,
      retry: !!(match && open.retry),
      usage: d.usage,
      ...(valid
        ? { wait: token - start, decode: time - token, first: token, start, end: time }
        : {}),
    })
    open = undefined
  }
  return rows
}
export function interval(a, b) {
  return new Date(a).toISOString() + ' → ' + new Date(b).toISOString()
}

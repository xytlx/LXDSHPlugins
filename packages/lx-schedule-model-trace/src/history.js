import { problem, report } from './kit.js'

// Only use the async public log. Capture one exclusive end before reading.
// A fork's inherited prefix must never silently enter these reports.
const windowSize = 2048
const batch = 128
const missing = () =>
  problem(
    'Session history is unavailable or incomplete. Reopen the session and retry.',
    '会话记录不可用或不连续，请重新打开会话后重试。',
  )

export const natural = (n) => Number.isSafeInteger(n) && n >= 0
export const validId = (id) => typeof id === 'string' && id.length > 0 && id.length <= 512
export function history(analyze) {
  return () =>
    async function inspect({ agent, signal, arg = '' }) {
      signal.throwIfAborted()
      const s = agent?.session,
        end = s?.seq
      if (!natural(end) || typeof s.readEvents !== 'function' || typeof s.isOwnSeq !== 'function')
        missing()
      const start = Math.max(0, end - windowSize)
      let excluded = 0,
        turn
      const events = []
      for (let from = start; from < end; from += batch) {
        const until = Math.min(end, from + batch)
        signal.throwIfAborted()
        const chunk = await s.readEvents(from, until)
        signal.throwIfAborted()
        if (!Array.isArray(chunk) || chunk.length !== until - from) missing()
        for (const [i, e] of chunk.entries()) {
          if (e?.seq !== from + i || !e.data || typeof e.type !== 'string') missing()
          if (!s.isOwnSeq(e.seq)) {
            excluded++
            continue
          }
          if (e.type === 'turn/start') turn = e.data.turn
          events.push({
            seq: e.seq,
            time: e.time,
            type: e.type,
            d: e.data,
            turn: e.data.turn ?? turn,
          })
          if (e.type === 'turn/end') turn = undefined
        }
      }
      const { head, rows } = analyze(events, arg, signal)
      const shown = rows.slice(0, 20)
      if (rows.length > shown.length)
        shown.push([
          'Showing 20 of ' + rows.length + ' rows.',
          '显示前 20 行，共 ' + rows.length + ' 行。',
        ])
      const range = events.length ? '@' + events[0].seq + '–@' + events.at(-1).seq : '∅'
      const footer = [
        (start ? 'Recent events only' : 'Session events') +
          ' · ' +
          range +
          (excluded ? ' · inherited prefix excluded' : ''),
        (start ? '仅检查最近事件' : '本会话事件') +
          ' · ' +
          range +
          (excluded ? ' · 已排除继承记录' : ''),
      ]
      return report(head, [...shown, footer])
    }
}

export function message(e) {
  if (e.type === 'user/message' && e.d.source?.kind === 'user') return e.d
  if (e.type === 'assistant/message') return e.d.message
}
export function visible(blocks) {
  if (!Array.isArray(blocks)) return []
  return blocks.filter((x) => x?.type === 'text' && typeof x.text === 'string').map((x) => x.text)
}
export function textBudget() {
  let remaining = 2 * 1024 * 1024
  return (blocks) => {
    const parts = visible(blocks)
    for (const s of parts) {
      remaining -= s.length + 1
      if (remaining < 0)
        problem(
          'Too much text in this window. Check a shorter session.',
          '当前范围内正文过长，请检查较短的会话。',
        )
    }
    return parts
  }
}

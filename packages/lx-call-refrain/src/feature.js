import { history, natural, validId } from './history.js'
import { clean, report } from './kit.js'
function repeats(list, start, length) {
  if (start + 2 * length > list.length) return false
  for (let j = 0; j < length; j++)
    if (list[start + j].name !== list[start + j + length].name) return false
  return true
}
export const create = history((events) => {
  const calls = new Map(),
    outcomes = new Map(),
    counts = new Map()
  for (const { type, d, seq } of events) {
    if (!natural(d.turn)) continue
    if (type === 'tool/call') {
      if (!calls.has(d.turn)) calls.set(d.turn, [])
      const key = validId(d.callId) ? JSON.stringify([d.turn, d.callId]) : null
      const name = validId(d.name) ? d.name : null
      calls.get(d.turn).push({ key, name: name || Symbol(), seq })
      counts.set(key, (counts.get(key) || 0) + 1)
    }
    if (type === 'tool/result') {
      const id = d.message?.source?.callId ?? d.message?.toolCallId
      if (!validId(id)) continue
      const key = JSON.stringify([d.turn, id])
      if (outcomes.has(key)) outcomes.set(key, null)
      else outcomes.set(key, { seq, failed: !!d.error || d.message?.isError === true })
    }
  }
  const rows = []
  for (const [turn, list] of [...calls].reverse()) {
    for (let i = 0; i < list.length; ) {
      let found = 0
      for (let p = 1; p <= 12 && i + 3 * p <= list.length; p++) {
        if (!repeats(list, i, p) || !repeats(list, i + p, p)) continue
        let k = 3
        while (repeats(list, i + (k - 1) * p, p)) k++
        found = p * k
        const sequence = list.slice(i, i + found)
        let failed = 0,
          missing = 0
        for (const entry of sequence) {
          const result = outcomes.get(entry.key)
          if (!entry.key || !result || counts.get(entry.key) !== 1 || result.seq <= entry.seq)
            missing++
          else if (result.failed) failed++
        }
        const s =
          'T' +
          turn +
          ' @' +
          list[i].seq +
          ' · ' +
          sequence
            .slice(0, p)
            .map((x) => clean(x.name, 36))
            .join(' → ') +
          ' · ×' +
          k
        rows.push([
          s + ' · period ' + p + ' · ' + failed + ' failed · ' + missing + ' unknown',
          s + ' · 周期 ' + p + ' · 失败 ' + failed + ' · 结果未知 ' + missing,
        ])
        break
      }
      i += found || 1
    }
  }
  const warning = [
    'Three or more repeats by tool name. A normal batch can look similar.',
    '按工具名连续重复至少三轮。正常批处理也会重复，不能据此断定死循环。',
  ]
  return report(
    rows.length
      ? ['Repeated sequences · ' + rows.length, '重复序列 · ' + rows.length + ' 段']
      : ['No repeated sequence here.', '未发现重复序列。'],
    [warning, ...rows],
  )
})

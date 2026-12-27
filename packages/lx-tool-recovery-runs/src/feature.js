import { history, validId } from './history.js'
import { bar, same } from './charts.js'
import { report } from './kit.js'
export const create = history((events) => {
  const calls = new Map(),
    runs = new Map(),
    rows = []
  let unmatched = 0,
    recovered = 0
  const key = (d, id) => JSON.stringify([d.turn, d.step, id])
  function emit(row, end) {
    const range = '@' + row.from + ' → @' + row.last + (end !== undefined ? ' → @' + end : '')
    rows.push(
      bar(
        same(row.name),
        row.n,
        ['failures', '次失败'],
        end !== undefined ? ['recovered', '后续成功'] : ['open', '未见成功'],
        same(range),
      ),
    )
  }
  for (const { type, d, seq } of events) {
    if (type === 'tool/call' && validId(d.callId)) {
      const k = key(d, d.callId)
      calls.set(k, calls.has(k) ? null : d.name)
    }
    if (type !== 'tool/result') continue
    const m = d.message,
      id = m?.source?.callId ?? m?.toolCallId,
      k = key(d, id),
      name = calls.get(k)
    calls.delete(k)
    if (
      !validId(name) ||
      !validId(id) ||
      (m.toolCallId !== undefined && m.toolCallId !== id) ||
      (m.isError !== undefined && typeof m.isError !== 'boolean')
    ) {
      unmatched++
      continue
    }
    const run = runs.get(name)
    if (m.isError || d.error) {
      const row = run ?? { name, from: seq, n: 0 }
      row.last = seq
      row.n++
      runs.set(name, row)
    } else if (run) {
      emit(run, seq)
      runs.delete(name)
      recovered++
    }
  }
  for (const row of runs.values()) emit(row)
  return report(
    [
      recovered + ' recovered · ' + runs.size + ' open · ' + unmatched + ' unmatched',
      recovered + ' 组后续成功 · ' + runs.size + ' 组未见成功 · ' + unmatched + ' 条未配对',
    ],
    [
      ['A later success may belong to another request.', '后续成功可能属于其他请求。'],
      ...rows.reverse(),
    ],
  )
})

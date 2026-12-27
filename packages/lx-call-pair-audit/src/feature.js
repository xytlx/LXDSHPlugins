import { history, validId } from './history.js'
import { report } from './kit.js'
export const create = history((events) => {
  const pairs = new Map(),
    ended = new Map(),
    rows = []
  let matched = 0,
    edges = 0,
    issues = 0
  function add(e, a, b, boundary = false) {
    const label = '@' + e.seq + ' · '
    if (boundary) edges++
    else issues++
    rows.push([label + a, label + b])
  }
  for (const e of events) {
    const { d, type } = e
    if (type === 'turn/end') ended.set(d.turn, e.seq)
    const opening = type === 'tool/call'
    if (!opening && type !== 'tool/result') continue
    const m = d.message
    const id = opening ? d.callId : (m?.source?.callId ?? m?.toolCallId)
    if (!validId(id) || !id.trim()) {
      add(e, 'missing ID', '缺失调用标识')
      continue
    }
    if (
      !opening &&
      m.source?.callId !== undefined &&
      m.toolCallId !== undefined &&
      m.source.callId !== m.toolCallId
    ) {
      add(e, 'inconsistent receipt IDs', '回执标识不一致')
      continue
    }
    const key = JSON.stringify([d.turn, id])
    const entry = pairs.get(key) || {}
    pairs.set(key, entry)
    const part = opening ? 'call' : 'reply'
    if (entry[part]) {
      entry.repeat = true
      add(e, 'duplicate ' + part, opening ? '重复调用标识' : '重复回执')
    } else entry[part] = e
  }
  for (const { call, reply, repeat } of pairs.values()) {
    if (!call) {
      const hasStart = events.some(
        (e) => e.type === 'turn/start' && e.turn === reply.turn && e.seq < reply.seq,
      )
      if (hasStart) add(reply, 'receipt without call', '本轮回执未见调用')
      else add(reply, 'boundary · call not observed', '窗口边界 · 未观察到调用', true)
    } else if (!reply) {
      if (ended.get(call.turn) > call.seq)
        add(call, 'unanswered in finished turn', '已结束轮次缺失回执')
      else add(call, 'pending or window boundary', '仍在执行或位于窗口边界', true)
    } else if (reply.seq < call.seq)
      add(reply, 'receipt before call @' + call.seq, '回执早于调用 @' + call.seq)
    else if (call.d.step !== reply.d.step)
      add(reply, 'step mismatch with @' + call.seq, '步骤与 @' + call.seq + ' 不同')
    else if (!repeat) matched++
  }
  return report(
    [
      matched + ' matched · ' + issues + ' issues · ' + edges + ' boundaries',
      matched + ' 对匹配 · ' + issues + ' 个异常 · ' + edges + ' 个边界',
    ],
    rows,
  )
})

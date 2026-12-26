import { history, validId } from './history.js'
import { report } from './kit.js'
export const create = history((events) => {
  const pending = new Map(),
    closed = new Set(),
    rows = []
  let delivered = 0,
    orphan = 0,
    duplicate = 0,
    invalid = 0
  for (const e of events) {
    const queue = e.type === 'team/message/queued'
    if (!queue && e.type !== 'team/message/delivered') continue
    const d = e.d
    const keyParts = [
      d.teamId,
      queue ? d.message?.id : d.messageId,
      queue ? d.message?.targetId : d.targetId,
    ]
    if (d.version !== 2 || !keyParts.every(validId)) {
      invalid++
      continue
    }
    const key = JSON.stringify(keyParts)
    if (closed.has(key) || (queue && pending.has(key))) {
      duplicate++
      continue
    }
    if (queue) {
      pending.set(key, e.seq)
      continue
    }
    if (!pending.has(key)) {
      orphan++
      rows.push(['@' + e.seq + ' · unmatched receipt', '@' + e.seq + ' · 缺发送记录'])
      continue
    }
    const tag = '@' + pending.get(key) + ' → @' + e.seq
    rows.push([tag + ' · delivered', tag + ' · 已记送达'])
    delivered++
    pending.delete(key)
    closed.add(key)
  }
  if (!pending.size && !rows.length && !invalid)
    return report(['No team messages here.', '范围内未见团队消息。'])
  return report(
    [
      delivered + ' delivered · ' + pending.size + ' without receipt',
      '已记送达 ' + delivered + ' · 缺回执 ' + pending.size,
    ],
    [
      [
        'Unmatched ' + orphan + ' · duplicate ' + duplicate + ' · invalid ' + invalid,
        '孤立回执 ' + orphan + ' · 重复 ' + duplicate + ' · 异常 ' + invalid,
      ],
      [
        'A receipt confirms logged delivery only. Absence is inconclusive.',
        '回执仅说明记录了送达，缺少回执不能断定投递失败。',
      ],
      ...[...pending.values()]
        .reverse()
        .map((n) => ['@' + n + ' · no receipt', '@' + n + ' · 缺回执']),
      ...rows.reverse(),
    ],
  )
})

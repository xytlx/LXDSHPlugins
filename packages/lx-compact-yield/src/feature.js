import { history, natural, validId } from './history.js'
import { problem, report } from './kit.js'
export const create = history((events) => {
  const groups = new Map(),
    seen = new Set()
  let total = 0,
    complete = 0,
    failed = 0,
    open = 0,
    invalid = 0,
    members = 0
  for (const e of events) {
    if (!['compaction/start', 'compaction/summary', 'compaction/end'].includes(e.type)) continue
    const id = e.d.compactionId
    if (!validId(id)) {
      invalid++
      continue
    }
    const record = groups.get(id) || { seq: e.seq }
    const key = e.type.split('/')[1]
    if (record[key]) record.duplicate = true
    record[key] = e
    groups.set(id, record)
    if (key !== 'summary') continue
    const list = e.d.shadowedSeqs
    if (!Array.isArray(list) || !list.every(natural)) {
      record.bad = true
      continue
    }
    members += list.length
    if (members > 150000)
      problem('Too many covered entries to compare.', '覆盖条目过多，无法一次比较。')
    // Ranges can be reversed or discontinuous. Use exact surface IDs only.
    const ids = new Set(list)
    record.repeated = 0
    for (const i of ids) {
      if (seen.has(i)) record.repeated++
      seen.add(i)
    }
  }
  if (!groups.size && !invalid) return report(['No compaction records here.', '范围内未见压缩记录。'])
  const rows = []
  for (const x of groups.values()) {
    const { start, end, summary } = x
    const prefix = '@' + x.seq + ' · '
    let state
    if (
      x.duplicate ||
      x.bad ||
      (end &&
        start &&
        (start.seq >= end.seq ||
          !natural(start.time) ||
          !natural(end.time) ||
          end.time < start.time)) ||
      (summary && ((start && summary.seq < start.seq) || (end && summary.seq > end.seq)))
    ) {
      invalid++
      state = ['inconsistent', '记录异常']
    } else if (!start) {
      state = ['missing start', '未见开始']
      invalid++
    } else if (!end) {
      state = ['open', '未见结束']
      open++
    } else if (end.d.error !== undefined) {
      state = ['failed', '压缩失败']
      failed++
    } else if (!summary) {
      state = ['no summary', '未见摘要']
      invalid++
    } else {
      state = ['complete', '已完成']
      complete++
      total += end.time - start.time
    }
    const ms =
      start && end && natural(end.time - start.time) ? ' · ' + (end.time - start.time) + ' ms' : ''
    const tokens = summary?.d.shadowedTokenCount
    const price = natural(tokens) ? tokens : '?'
    const extra = summary
      ? [
          ' · ' + price + ' estimated · ' + (x.repeated ?? '?') + ' repeated',
          ' · 估算覆盖 ' + price + ' · 重复 ' + (x.repeated ?? '?') + ' 项',
        ]
      : ['', '']
    rows.push(state.map((v, i) => prefix + v + ms + extra[i]))
  }
  return report(
    [
      complete + ' complete · ' + failed + ' failed · ' + open + ' open',
      '完成 ' + complete + ' · 失败 ' + failed + ' · 未结束 ' + open,
    ],
    [
      [
        'Completed time ' + total + ' ms · incomplete or invalid ' + invalid,
        '完成项总时长 ' + total + ' ms · 缺项或异常 ' + invalid,
      ],
      [
        'Coverage in estimated tokens. Repeated means previously covered event IDs.',
        '覆盖量按 token 估算。重复项按已出现过的事件序号核对。',
      ],
      ...rows.reverse(),
    ],
  )
})

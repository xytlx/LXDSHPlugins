import { history, natural, validId } from './history.js'
import { clean, report } from './kit.js'
export const create = history((events) => {
  const requests = new Map(),
    spans = [],
    tools = new Map()
  let invalid = 0,
    open = 0,
    orphan = 0,
    sum = 0,
    unique = 0
  for (const e of events) {
    if (!['approval/asked', 'approval/decided'].includes(e.type)) continue
    const id = e.d.id
    if (!validId(id)) {
      invalid++
      continue
    }
    const pair = requests.get(id) || { asks: [], ends: [] }
    if (e.type === 'approval/asked') pair.asks.push(e)
    else pair.ends.push(e)
    requests.set(id, pair)
  }
  if (!requests.size && !invalid) return report(['No approval records here.', '范围内未见审批记录。'])
  for (const { asks, ends } of requests.values()) {
    if (asks.length > 1 || ends.length > 1) {
      invalid++
      continue
    }
    if (!asks.length) {
      orphan++
      continue
    }
    if (!ends.length) {
      open++
      continue
    }
    const [a] = asks,
      [b] = ends
    if (
      a.seq > b.seq ||
      !natural(a.time) ||
      !natural(b.time) ||
      a.time > b.time ||
      !Number.isSafeInteger(sum + b.time - a.time)
    ) {
      invalid++
      continue
    }
    const elapsed = b.time - a.time
    spans.push([a.time, b.time])
    const name = clean(a.d.toolName || '?')
    const entry = tools.get(name) || { ms: 0, count: 0 }
    entry.count++
    entry.ms += elapsed
    tools.set(name, entry)
    sum += elapsed
  }
  let cutoff = 0
  for (const [a, b] of spans.sort((x, y) => x[0] - y[0])) {
    unique += Math.max(0, b - Math.max(a, cutoff))
    cutoff = Math.max(cutoff, b)
  }
  const rows = [
    [
      'No decision ' + open + ' · no request ' + orphan + ' · invalid ' + invalid,
      '未见决定 ' + open + ' · 缺请求 ' + orphan + ' · 异常 ' + invalid,
    ],
  ]
  for (const [name, x] of [...tools].sort((a, b) => b[1].ms - a[1].ms)) {
    const s = name + ' · ' + x.count + ' · ' + x.ms + ' ms'
    rows.push([s, s])
  }
  rows.push([
    'Closed intervals only. Tool totals can overlap.',
    '仅计入有效闭合区间，各工具的累计耗时可能重叠。',
  ])
  return report(
    spans.length
      ? [
          unique + ' ms unique · ' + sum + ' ms summed',
          '去重 ' + unique + ' ms · 累计 ' + sum + ' ms',
        ]
      : ['No valid waiting intervals.', '未见有效等待区间。'],
    rows,
  )
})

import { history, validId, natural } from './history.js'
import { report } from './kit.js'
import { sample } from './usage.js'
export const create = history((events) => {
  let prev,
    pairs = 0,
    skipped = 0
  const changes = []
  for (const e of events) {
    if (e.type === 'assistant/attempt') {
      prev = undefined
      continue
    }
    if (e.type !== 'assistant/message') continue
    const u = sample(e),
      route = e.d.message?.source
    if (
      !validId(route?.provider) ||
      !validId(route.model) ||
      !u?.exact ||
      !u.input ||
      !natural(u.read)
    ) {
      skipped++
      prev = undefined
      continue
    }
    const record = {
      route,
      ratio: u.read / u.input,
      key: 'T' + (natural(e.d.turn) ? e.d.turn : '?') + ' @' + e.seq,
      input: u.input,
    }
    if (prev && route.provider === prev.route.provider && route.model === prev.route.model) {
      pairs++
      const delta = prev.ratio - record.ratio
      if (delta > 0) changes.push({ before: prev, after: record, delta })
    }
    prev = record
  }
  const rows = [
    [
      'Comparable pairs ' + pairs + ' · skipped ' + skipped,
      '可比较 ' + pairs + ' 对 · 跳过 ' + skipped + ' 项',
    ],
  ]
  if (!pairs) return report(['No comparable pair yet.', '还没有可比较的相邻请求。'], rows)
  changes.sort((a, b) => b.delta - a.delta)
  const pct = (v) => (100 * v).toFixed(1) + '%'
  const pp = (v) => (v < 0.0005 ? '<0.1' : (100 * v).toFixed(1))
  for (const { before, after, delta } of changes) {
    const note = before.key + ' → ' + after.key + ' · ' + pct(before.ratio) + ' → ' + pct(after.ratio)
    rows.push([note + ' · ' + pp(delta) + ' pp', note + ' · 下降 ' + pp(delta) + ' 个百分点'])
  }
  rows.splice(1, 0, [
    'Cache reads divided by reported input. A change alone does not identify its cause.',
    '缓存读取量除以已报输入量。比例变化本身不能证明原因。',
  ])
  if (!changes.length)
    return report(['No drop in comparable pairs.', '可比较的记录中未见下降。'], rows)
  const value = pp(changes[0].delta)
  return report(['Largest drop · ' + value + ' pp', '最大下降 · ' + value + ' 个百分点'], rows)
})

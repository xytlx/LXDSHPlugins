import { segments, problem, report } from './kit.js'
const bad = () =>
  problem(
    'Use planned and received arrays of ISO timestamps with a time zone.',
    '请提供 planned 和 received 两个数组，时间使用带时区的 ISO 格式。',
  )
function points(list) {
  if (!Array.isArray(list) || list.length > 5000) bad()
  return list
    .map((s, i) => {
      if (
        typeof s !== 'string' ||
        !/^\d{4}-(?:0[1-9]|1[0-2])-(?:0[1-9]|[12]\d|3[01])T(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d{1,3})?(?:Z|[+-](?:0\d|1[0-3]):[0-5]\d|[+-]14:00)$/u.test(
          s,
        )
      )
        bad()
      const iso = Date.parse(s),
        day = s.slice(0, 10)
      if (!Number.isFinite(iso) || new Date(day + 'T00:00:00Z').toISOString().slice(0, 10) !== day)
        bad()
      return { stamp: iso, row: i + 1 }
    })
    .sort((a, b) => a.stamp - b.stamp)
}
export function create() {
  return async ({ files, arg }) => {
    const [path, seconds = '300'] = segments(arg, 2)
    if (!/^(0|[1-9]\d{0,4})$/u.test(seconds) || Number(seconds) > 86400)
      problem('Choose a tolerance of 0 to 86400 seconds.', '容差应为 0 至 86400 秒。')
    const raw = await files.text(path, 1024 * 1024)
    let data
    try {
      data = JSON.parse(raw)
    } catch {
      bad()
    }
    const planned = points(data?.planned),
      received = points(data?.received)
    const tolerance = Number(seconds) * 1000
    const extra = [],
      missing = [],
      drift = []
    let i = 0,
      j = 0,
      paired = 0
    // Sorted equal-width windows: the earliest feasible receipt can be
    // consumed without preventing a maximum-cardinality ordered matching.
    while (i < planned.length || j < received.length) {
      const p = planned[i],
        r = received[j]
      if (!p || (r && r.stamp < p.stamp - tolerance)) {
        extra.push(r.row)
        j++
        continue
      }
      if (!r || p.stamp + tolerance < r.stamp) {
        missing.push(p.row)
        i++
        continue
      }
      paired++
      i++
      j++
      const delta = (r.stamp - p.stamp) / 1000
      if (!delta) continue
      const prefix = '#' + p.row + ' → #' + r.row + ' · '
      drift.push([
        prefix + Math.abs(delta) + (delta > 0 ? ' s late' : ' s early'),
        prefix + (delta > 0 ? '延迟 ' : '提前 ') + Math.abs(delta) + ' 秒',
      ])
    }
    const rows = [
      [
        '±' + seconds + ' s · chronological pairs by original row',
        '±' + seconds + ' 秒 · 按时间顺序配对，编号为原数组位置',
      ],
    ]
    for (const [list, en, zh] of [
      [missing, 'Missing plan receipts', '缺回执的计划'],
      [extra, 'Extra receipts', '额外回执'],
    ]) {
      if (list.length) {
        const detail =
          ' · ' +
          list
            .slice(0, 12)
            .map((x) => '#' + x)
            .join(', ') +
          (list.length > 12 ? ' …' : '')
        rows.push([en + detail, zh + detail])
      }
    }
    rows.push(...drift.slice(0, 12))
    if (drift.length > 12)
      rows.push([
        'Showing 12 of ' + drift.length + ' offsets.',
        '显示 12 处时间偏差，共 ' + drift.length + ' 处。',
      ])
    return report(
      [
        paired + ' paired · ' + missing.length + ' missing · ' + extra.length + ' extra',
        '配对 ' + paired + ' · 缺回执 ' + missing.length + ' · 额外 ' + extra.length,
      ],
      rows,
    )
  }
}

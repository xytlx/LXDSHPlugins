import { report, problem } from './kit.js'
import { schedules, utc } from './schedules.js'
export function create({ ctx }) {
  return async ({ arg, signal }) => {
    if (!/^\d{1,4}$/u.test(arg) || Number(arg) < 1 || Number(arg) > 1440)
      problem('Enter 1–1,440 minutes.', '请输入 1 至 1,440 分钟。')
    const duration = Number(arg) * 60000
    const active = (await schedules(ctx, signal)).filter((x) => x.status === 'active')
    const timed = active.filter((x) => x.at !== null).sort((a, b) => a.at - b.at)
    const missing = active.filter((x) => x.at === null)
    let group,
      peak = 0,
      first = 0
    const groups = []
    for (const [i, x] of timed.entries()) {
      while (first < i && timed[first].at + duration <= x.at) first++
      const live = i - first + 1
      peak = Math.max(peak, live)
      if (live === 1) {
        group = { from: x.at, items: [], peak: 0 }
        groups.push(group)
      }
      group.items.push(x.no)
      group.peak = Math.max(live, group.peak)
      group.until = x.at + duration
    }
    const overlap = groups.filter((g) => g.items.length > 1)
    const labels = (items) =>
      items
        .slice(0, 16)
        .map((n) => '#' + n)
        .join(' ') + (items.length > 16 ? ' …' : '')
    const rows = overlap.slice(0, 40).map((g) => {
      const s = utc(g.from) + ' → ' + utc(g.until) + ' · ' + labels(g.items)
      return [s + ' · peak ' + g.peak, s + ' · 峰值 ' + g.peak]
    })
    if (overlap.length > 40) rows.push(['First 40 groups shown.', '仅显示前 40 组。'])
    if (missing.length)
      rows.push([
        'No valid time · ' + labels(missing.map((x) => x.no)),
        '时间未知 · ' + labels(missing.map((x) => x.no)),
      ])
    rows.push([
      'List position only · active ' + active.length + ' · ' + arg + ' min',
      '按列表序号 · 活动 ' + active.length + ' · ' + arg + ' 分钟',
    ])
    return report(
      [
        'Peak ' + peak + ' · ' + overlap.length + ' groups · unknown ' + missing.length,
        '并发峰值 ' + peak + ' · 冲突组 ' + overlap.length + ' · 时间未知 ' + missing.length,
      ],
      rows,
    )
  }
}

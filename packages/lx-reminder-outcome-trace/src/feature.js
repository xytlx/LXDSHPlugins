import { history } from './history.js'
import { report } from './kit.js'
import { deliveries, caution } from './deliveries.js'
export const create = history((events) => {
  const labels = [
    ['replied', '已回复'],
    ['failed', '失败或阻塞'],
    ['cancelled', '中断或取消'],
    ['no final', '无最终回复'],
    ['ambiguous', '归属不明'],
  ]
  const counts = labels.map(() => 0)
  const rows = deliveries(events).map((d) => {
    const n = d.ambiguous
      ? 4
      : ['error', 'blocked', 'max-tokens'].includes(d.end)
        ? 1
        : ['aborted', 'interrupted'].includes(d.end)
          ? 2
          : d.reply && d.end === 'completed'
            ? 0
            : 3
    counts[n]++
    const prefix = '@' + d.seq + (d.last ? ' → @' + d.last : '') + ' · '
    return labels[n].map((s) => prefix + s)
  })
  return report(
    [0, 1].map(
      (i) =>
        rows.length +
        (i ? ' 条通知 · ' : ' notices · ') +
        labels.map((x, j) => x[i] + ' ' + counts[j]).join(' · '),
    ),
    [caution, ...rows.reverse()],
  )
})

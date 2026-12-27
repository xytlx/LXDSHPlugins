import { history } from './history.js'
import { report, problem, clean } from './kit.js'
import { deliveries, caution } from './deliveries.js'
export const create = history((events, arg) => {
  if (!arg || arg.length > 180 || /[\s\p{Cc}]/u.test(arg))
    problem('Use a single model ID.', '请输入单个模型标识。')
  const labels = [
    ['match', '相符'],
    ['different', '不同'],
    ['mixed', '多模型'],
    ['unknown', '未记录'],
    ['ambiguous', '归属不明'],
  ]
  const tally = labels.map(() => 0)
  const rows = deliveries(events).map((d) => {
    const i = d.ambiguous
      ? 4
      : !d.models.size
        ? 3
        : d.models.size > 1
          ? 2
          : d.models.has(arg)
            ? 0
            : 1
    tally[i]++
    const models = d.ambiguous
      ? ''
      : [...d.models]
          .slice(0, 4)
          .map((x) => clean(x, 64))
          .join(' / ')
    return labels[i].map((s) => '@' + d.seq + ' · ' + s + (models ? ' · ' + models : ''))
  })
  return report(
    [0, 1].map((i) => labels.map((l, j) => l[i] + ' ' + tally[j]).join(' · ')),
    [caution, ...rows.reverse()],
  )
})

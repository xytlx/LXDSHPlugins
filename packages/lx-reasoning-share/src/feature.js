import { history, natural } from './history.js'
import { steps } from './steps.js'
import { bar, same, round } from './charts.js'
import { report } from './kit.js'
export const create = history((events) => {
  let sum = 0,
    part = 0,
    missing = 0,
    bad = 0,
    empty = 0
  const rows = steps(events, false).map((e) => {
    const label = same(e.label),
      n = e.usage?.outputTokens,
      r = e.usage?.reasoningTokens
    if (n === undefined || r === undefined) {
      missing++
      return bar(
        label,
        null,
        same(''),
        ['missing', '未上报'],
        ['No complete breakdown', '缺少细分用量'],
      )
    }
    if (!natural(n) || !natural(r) || r > n || !natural(n + sum)) {
      bad++
      return bar(
        label,
        null,
        same(''),
        ['inconsistent', '数据矛盾'],
        ['Invalid token counts', '用量关系无效'],
      )
    }
    if (!n) {
      empty++
      return bar(
        label,
        null,
        same(''),
        ['zero output', '零输出'],
        ['No ratio for zero output', '零输出不计算比例'],
      )
    }
    sum += n
    part += r
    return bar(
      label,
      (r * 100) / n,
      same('%'),
      r ? ['reported', '已上报'] : ['zero reasoning', '思考为零'],
      [
        'Reasoning ' + r + ' · other ' + (n - r) + ' · total ' + n,
        '思考 ' + r + ' · 其他 ' + (n - r) + ' · 合计 ' + n,
      ],
    )
  })
  const ratio = sum ? round((part * 100) / sum) + '%' : '—'
  return report(
    [
      ratio + ' · ' + missing + ' missing · ' + bad + ' inconsistent · ' + empty + ' zero output',
      ratio + ' · 未上报 ' + missing + ' · 矛盾 ' + bad + ' · 零输出 ' + empty,
    ],
    rows.reverse(),
  )
})

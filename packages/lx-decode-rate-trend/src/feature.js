import { history, natural } from './history.js'
import { steps, interval } from './steps.js'
import { bar, same, round } from './charts.js'
import { report } from './kit.js'
export const create = history((events) => {
  let ms = 0,
    tokens = 0,
    count = 0,
    retries = 0,
    missing = 0
  const rows = steps(events).map((e) => {
    const label = same(e.label),
      n = e.usage?.outputTokens
    if (e.retry) {
      retries++
      return bar(label, null, same(''), ['retried', '重试'], ['Excluded from rate', '不计入速率'])
    }
    if (!natural(n) || !(e.decode > 0) || !natural(ms + e.decode) || !natural(tokens + n)) {
      missing++
      return bar(
        label,
        null,
        same(''),
        ['missing', '缺失'],
        ['Check usage and positive duration', '请核对用量与正时长'],
      )
    }
    tokens += n
    ms += e.decode
    count++
    const data = n + ' / ' + e.decode + ' ms · ' + interval(e.first, e.end)
    return bar(label, (1000 * n) / e.decode, same('tok/s'), ['measured', '有效'], same(data))
  })
  const rate = count ? round((tokens * 1000) / ms) + ' tok/s' : '—'
  return report(
    [
      rate + ' · ' + count + ' measured · ' + retries + ' retried · ' + missing + ' missing',
      rate + ' · 有效 ' + count + ' · 重试 ' + retries + ' · 缺失 ' + missing,
    ],
    rows.reverse(),
  )
})

import { history } from './history.js'
import { steps, interval } from './steps.js'
import { bar, same } from './charts.js'
import { problem, report } from './kit.js'
export const create = history((events, arg) => {
  if (!/^\d{1,8}$/u.test(arg) || Number(arg) <= 0)
    problem(
      'Enter a positive budget in milliseconds, up to eight digits.',
      '请输入不超过八位的正整数毫秒预算。',
    )
  const budget = Number(arg),
    waits = []
  let longest = 0,
    streak = 0,
    retried = 0,
    missing = 0,
    over = 0
  const rows = steps(events).map((e) => {
    const label = same(e.label)
    if (e.retry || e.wait === undefined) {
      if (e.retry) retried++
      else missing++
      streak = 0
      return bar(label, null, same(''), e.retry ? ['retried', '重试'] : ['missing', '缺失'], [
        'Excluded from P95',
        '未计入 P95',
      ])
    }
    const slow = e.wait > budget
    if (slow) over++
    streak = slow ? streak + 1 : 0
    longest = Math.max(longest, streak)
    waits.push(e.wait)
    const line = interval(e.start, e.first)
    const delta = (slow ? '+' : '') + (e.wait - budget) + ' ms'
    return bar(label, e.wait, same('ms'), slow ? ['over', '超出'] : ['within', '达标'], [
      delta + ' · streak ' + streak + ' · ' + line,
      delta + ' · 连续超出 ' + streak + ' · ' + line,
    ])
  })
  waits.sort((a, b) => a - b)
  const p = waits.length ? waits[Math.ceil(waits.length * 0.95) - 1] + ' ms' : '—'
  return report(
    [
      'P95 ' +
        p +
        ' · ' +
        over +
        ' over ' +
        budget +
        ' ms · streak ' +
        longest +
        ' · ' +
        retried +
        ' retried · ' +
        missing +
        ' missing',
      'P95 ' +
        p +
        ' · 超出 ' +
        budget +
        ' ms 共 ' +
        over +
        ' 步 · 最长连续 ' +
        longest +
        ' · 重试 ' +
        retried +
        ' · 缺失 ' +
        missing,
    ],
    rows.reverse(),
  )
})

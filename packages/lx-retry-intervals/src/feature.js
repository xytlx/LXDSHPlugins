import { history, natural, validId } from './history.js'
import { report } from './kit.js'
export const create = history((events) => {
  const ids = new Map()
  let invalid = 0,
    noPlan = 0,
    noStart = 0,
    total = 0,
    observed = 0,
    n = 0
  const rows = []
  for (const e of events) {
    if (!['llm/retry', 'llm/retry-started'].includes(e.type)) continue
    const id = e.d.retryId
    if (!validId(id)) {
      invalid++
      continue
    }
    const record = ids.get(id) || { plans: [], starts: [] }
    if (e.type === 'llm/retry') record.plans.push(e)
    else record.starts.push(e)
    ids.set(id, record)
  }
  if (!ids.size && !invalid)
    return report(['No model retry records here.', '范围内未见模型重试记录。'])
  for (const { plans, starts } of ids.values()) {
    if (plans.length > 1 || starts.length > 1) {
      invalid++
      continue
    }
    const a = plans[0],
      b = starts[0]
    if (!a) {
      noPlan++
      rows.push(['@' + b.seq + ' · no plan', '@' + b.seq + ' · 缺重试计划'])
      continue
    }
    if (!b) {
      noStart++
      rows.push(['@' + a.seq + ' · no start', '@' + a.seq + ' · 未见开始'])
      continue
    }
    const plan = a.d.delayMs,
      elapsed = b.time - a.time
    if (
      ['turn', 'step', 'retry'].some((k) => !natural(a.d[k]) || a.d[k] !== b.d[k]) ||
      a.seq >= b.seq ||
      !natural(plan) ||
      !natural(a.time) ||
      !natural(b.time) ||
      !natural(elapsed) ||
      !natural(total + plan) ||
      !natural(observed + elapsed)
    ) {
      invalid++
      continue
    }
    n++
    total += plan
    observed += elapsed
    const delta = (elapsed >= plan ? '+' : '') + (elapsed - plan) + ' ms'
    const tag =
      'T' +
      a.d.turn +
      ' · S' +
      a.d.step +
      ' · #' +
      a.d.retry +
      ' · @' +
      a.seq +
      ' · ' +
      plan +
      ' → ' +
      elapsed +
      ' ms'
    rows.push([tag + ' · delta ' + delta, tag + ' · 差值 ' + delta])
  }
  return report(
    n
      ? [
          n + ' paired · ' + total + ' ms planned · ' + observed + ' ms observed',
          '配对 ' + n + ' 次 · 计划 ' + total + ' ms · 实测 ' + observed + ' ms',
        ]
      : ['No valid retry pairs.', '未见有效重试配对。'],
    [
      [
        'No start ' + noStart + ' · no plan ' + noPlan + ' · invalid ' + invalid,
        '未见开始 ' + noStart + ' · 缺计划 ' + noPlan + ' · 异常 ' + invalid,
      ],
      [
        'Sum of paired intervals, including any time the computer was asleep.',
        '累计有效配对的时间间隔，可能包括电脑休眠时间。',
      ],
      ...rows.reverse(),
    ],
  )
})

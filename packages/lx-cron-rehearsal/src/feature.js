import { quantity, report, problem, segments } from './kit.js'

const usage = () =>
  problem(
    'Use five numeric fields and UTC or an IANA zone, e.g. 0 9 * * 1-5 | Asia/Shanghai.',
    '请使用五段数字规则与 IANA 时区，例如 0 9 * * 1-5 | Asia/Shanghai。',
  )
function localClock(fmt, ms) {
  const part = Object.fromEntries(fmt.formatToParts(ms).map((p) => [p.type, p.value]))
  return part.year + '-' + part.month + '-' + part.day + ' ' + part.hour + ':' + part.minute
}
export function create({ cron, now = Date.now }) {
  return async ({ arg }) => {
    const [expression, zone] = segments(arg, 2)
    if (
      !zone ||
      zone.length > 80 ||
      expression.length > 180 ||
      expression.split(/\s+/u).length !== 5 ||
      !/^[\d */,\t-]+$/u.test(expression)
    )
      usage()
    if (!cron) {
      try {
        cron = (await import('@deepseek-ai/dsh-util-time')).Cron
      } catch {
        problem(
          'The Host time utility is unavailable. Check the DSH version.',
          '未找到宿主时间模块，请检查 DSH 版本。',
        )
      }
    }
    let outcome
    try {
      outcome = cron.parse(expression, zone)
    } catch {
      usage()
    }
    if (outcome?.kind !== 'accepted') usage()
    const rule = outcome.rule
    const fmt = new Intl.DateTimeFormat('en-US', {
      timeZone: rule.timeZone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hourCycle: 'h23',
      hour: '2-digit',
      minute: '2-digit',
    })
    let lower = now()
    const rows = []
    for (let i = 0; i < 5; i++) {
      const utc = rule.next(lower)
      if (!utc) break
      const ms = Date.parse(utc)
      if (!Number.isFinite(ms) || ms <= lower)
        problem('Invalid time sequence. Recheck the rule.', '时间序列异常，请复核规则。')
      lower = ms
      const line =
        i +
        1 +
        '  ·  ' +
        localClock(fmt, ms) +
        '   →   ' +
        new Date(ms).toISOString().slice(0, 16).replace('T', ' ') +
        ' UTC'
      rows.push([line, line])
    }
    if (!rows.length)
      problem(
        'No future match. Verify day and month constraints.',
        '未找到未来触发点，请核对日期与月份限制。',
      )
    rows.push(['Calendar preview only. No task was scheduled.', '仅预演规则，未创建任务。'])
    return report(
      [
        'Next ' + quantity(rows.length - 1, 'match', 'matches') + ' · ' + rule.timeZone + ' → UTC',
        '未来 ' + (rows.length - 1) + ' 次匹配 · ' + rule.timeZone + ' → UTC',
      ],
      rows,
    )
  }
}

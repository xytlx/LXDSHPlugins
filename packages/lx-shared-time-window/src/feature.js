import { expect, parts, report } from './limits.js'
const hhmm = (ms) => new Date(ms).toISOString().slice(11, 16)
function time(s) {
  expect(
    /^(?:[01]\d|2[0-3]):[0-5]\d$/u.test(s),
    'Use 24-hour times from 00:00 to 23:59.',
    '请使用 00:00 至 23:59 的时刻。',
  )
  return Number(s.slice(0, 2)) * 60 + Number(s.slice(3))
}
function parse(spec) {
  const fields = /^([A-Za-z0-9_+-]+(?:\/[A-Za-z0-9_+-]+)*)\s+(\d\d:\d\d)-(\d\d:\d\d)$/u.exec(spec)
  expect(
    fields && fields[1].length <= 80,
    'Use Zone HH:MM-HH:MM, for example UTC 09:00-17:00.',
    '请使用时区 HH:MM-HH:MM，例如 UTC 09:00-17:00。',
  )
  const [, name, start, end] = fields,
    a = time(start),
    b = time(end)
  expect(a !== b, 'Choose different start and end times.', '起止时刻不能相同。')
  let clock
  try {
    clock = new Intl.DateTimeFormat('en-GB', {
      timeZone: name,
      hourCycle: 'h23',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    })
  } catch {
    expect(false, 'Check the IANA zone name.', '请核对 IANA 时区名。')
  }
  return {
    name,
    local: (ms) => clock.format(ms),
    open: (ms) => {
      const minute = time(clock.format(ms).slice(-5))
      return a < b ? minute >= a && minute < b : minute >= a || minute < b
    },
  }
}
export function create() {
  return async ({ arg, signal }) => {
    const [date, ...specs] = parts(arg, 3, 9)
    const at = Date.parse(date + 'T00:00:00Z')
    expect(
      /^20\d\d-\d\d-\d\d$/u.test(date) &&
        Number.isFinite(at) &&
        new Date(at).toISOString().slice(0, 10) === date,
      'Choose a valid UTC date from 2000–2099.',
      '请输入 2000 至 2099 年内有效的 UTC 日期。',
    )
    const zones = specs.map(parse)
    const rows = []
    let start,
      total = 0,
      intervals = 0
    // Iterate real UTC minutes so repeated and skipped local times keep their true duration.
    for (let i = 0; i <= 1440; i++) {
      const ms = at + i * 60000
      if (i % 120 === 0) signal.throwIfAborted()
      if (i < 1440 && zones.every((z) => z.open(ms))) {
        start ??= ms
        continue
      }
      if (start === undefined) continue
      const duration = (ms - start) / 60000
      total += duration
      intervals++
      const utc = 'UTC ' + hhmm(start) + '–' + (i === 1440 ? '24:00' : hhmm(ms)) + ' · ' + duration
      rows.push([utc + ' min', utc + ' 分钟'])
      for (const z of zones) {
        const text = z.name + ' · ' + z.local(start) + ' → ' + z.local(ms)
        rows.push([text, text])
      }
      start = undefined
    }
    if (!intervals)
      rows.push([
        'No common minutes. Try a different day or longer hours.',
        '没有共同可用时间，请尝试其他日期或延长时段。',
      ])
    return report(
      [
        date + ' UTC · ' + total + ' min · ' + intervals + ' windows',
        date + ' UTC · ' + total + ' 分钟 · ' + intervals + ' 个时段',
      ],
      rows,
    )
  }
}

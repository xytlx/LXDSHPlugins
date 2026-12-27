import { schedules, utc } from './schedules.js'
import { bar, chart, same } from './charts.js'
export function create({ ctx }) {
  return async ({ signal }) => {
    const tasks = await schedules(ctx, signal)
    const states = {
      active: ['active', '活动'],
      paused: ['paused', '暂停'],
      ended: ['ended', '结束'],
      unknown: ['unknown', '状态未知'],
    }
    const targets = {
      session: ['session', '现有会话'],
      new: ['new', '新会话'],
      new_once: ['new_once', '一次新建'],
      unknown: ['unknown', '未知目标'],
    }
    const count = (key, s) => tasks.filter((x) => x[key] === s).length
    const missing = tasks.filter((x) => x.status === 'active' && x.at === null).length
    const now = Date.now()
    const rows = [
      [0, 1].map((i) =>
        Object.keys(targets)
          .map((k) => targets[k][i] + ' ' + count('target', k))
          .join(' · '),
      ),
    ]
    const ordered = tasks.sort((a, b) => {
      const d = Object.keys(states).indexOf(a.status) - Object.keys(states).indexOf(b.status)
      return d || (a.at ?? Infinity) - (b.at ?? Infinity) || a.no - b.no
    })
    for (const x of ordered) {
      const active = x.status === 'active',
        time = active && x.at !== null ? utc(x.at) : null
      const minutes = time ? Math.max(0, Math.ceil((x.at - now) / 60000)) : null
      const detail = [0, 1].map(
        (i) =>
          targets[x.target][i] +
          ' · ' +
          (time ?? (active ? ['time unknown', '时间未知'][i] : ['inactive', '未活动'][i])) +
          (x.running ? [' · running', ' · 运行中'][i] : ''),
      )
      rows.push(bar(same('#' + x.no), minutes, ['min', '分钟'], states[x.status], detail))
    }
    return chart(
      [0, 1].map(
        (i) =>
          Object.keys(states)
            .map((s) => count('status', s) + ' ' + states[s][i])
            .join(' · ') +
          ' · ' +
          missing +
          [' unknown time', ' 个时间未知'][i],
      ),
      rows,
    )
  }
}

import { report, clean } from './kit.js'
const statuses = new Map([
  ['running', ['running', '运行中']],
  ['stopping', ['stopping', '停止中']],
  ['completed', ['completed', '已结束']],
  ['killed', ['killed', '已终止']],
  ['failed', ['failed', '失败']],
])
const active = (job) => job.status === 'running' || job.status === 'stopping'
export function create({ ctx, now = Date.now }) {
  return async ({ agent }) => {
    const unavailable = () =>
      report(['Job list unavailable · verify this session.', '无法获取作业列表，请确认会话可用。'])
    if (!agent?.id) return unavailable()
    let jobs
    try {
      jobs = ctx.jobs.list(agent.id).filter((job) => job.owner === agent.id && job.attached !== true)
    } catch {
      return unavailable()
    }
    if (!jobs.length)
      return report(
        ['No jobs registered to this session', '本会话暂无登记的后台作业'],
        [
          ['Jobs in other sessions are excluded.', '不包含其他会话中的作业。'],
          ['A foreground task may still be running. Check again after it moves to the background.',
            '前台任务可能仍在运行。转入后台后可再次检查。'],
        ],
      )
    const time = now()
    const total = jobs.filter(active).length
    const unknown = jobs.filter((job) => !statuses.has(job.status)).length
    const ended = jobs.length - total - unknown
    const rows = jobs
      .sort((a, b) => Number(active(b)) - Number(active(a)) || b.startedAt - a.startedAt)
      .slice(0, 24)
      .map((job) => {
        const status = statuses.get(job.status) || ['unknown', '状态未知']
        const end = active(job) ? time : job.finishedAt
        const elapsed = end - job.startedAt
        const duration = Number.isFinite(elapsed) && elapsed >= 0 ? (elapsed / 1000).toFixed(1) : null
        const id = clean(job.id, 60)
        const known = Number.isSafeInteger(job.exitCode)
        const exit = active(job)
          ? ['', '']
          : known
            ? [' · exit ' + job.exitCode, ' · 退出码 ' + job.exitCode]
            : [' · exit unknown', ' · 退出码未知']
        return [
          id + ' · ' + status[0] + ' · ' + (duration ? duration + ' s' : 'time unknown') + exit[0],
          id + ' · ' + status[1] + ' · ' + (duration ? duration + ' 秒' : '时长未知') + exit[1],
        ]
      })
    if (jobs.length > 24) rows.push(['Showing 24 jobs.', '仅显示前 24 项。'])
    if (total)
      rows.push(['Review active jobs before closing the session.', '离开前请确认是否需要等待活动作业。'])
    return report(
      [
        total + ' active · ' + ended + ' ended · ' + unknown + ' unknown',
        total + ' 个活动作业 · ' + ended + ' 个已结束 · ' + unknown + ' 个未知',
      ],
      rows,
    )
  }
}

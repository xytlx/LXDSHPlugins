import { clean, count, expect, limited, MiB, parts } from './limits.js'
import { table } from './tabular.js'
export function create() {
  return async ({ files, arg }) => {
    const [name, n] = parts(arg, 2),
      lanes = count(n, 32)
    const jobs = (await table(files, name, MiB / 2, ['id', 'minutes', 'resource'])).objects()
    expect(jobs.length && jobs.length <= 500, 'Provide 1–500 jobs.', '请提供 1 至 500 项任务。')
    const used = new Set()
    for (const job of jobs) {
      expect(
        job.id.trim() && !used.has(job.id.trim()),
        'Each job needs a unique ID.',
        '每项任务都需唯一编号。',
      )
      used.add(job.id.trim())
      job.duration = count(job.minutes, 525600)
      job.resource = job.resource.trim()
    }
    const ready = Array(lanes).fill(0),
      locks = new Map(),
      rows = []
    let peak = 0
    // Take the earliest available lane and the first runnable job at that time.
    while (jobs.length) {
      const free = Math.min(...ready),
        lane = ready.indexOf(free)
      let start = Infinity,
        index
      for (const [i, job] of jobs.entries()) {
        const candidate = Math.max(free, locks.get(job.resource) || 0)
        if (candidate < start) {
          start = candidate
          index = i
        }
        if (start === free) break
      }
      const [job] = jobs.splice(index, 1)
      const end = start + job.duration
      if (job.resource) locks.set(job.resource, end)
      ready[lane] = end
      peak = Math.max(peak, ready.filter((t) => t > start).length)
      const text = clean(job.id) + ' · ' + start + '–' + end
      rows.push([text + ' min · lane ' + (lane + 1), text + ' 分钟 · 通道 ' + (lane + 1)])
    }
    const duration = Math.max(...ready)
    return limited(
      [
        duration + ' min · peak ' + peak + ' · ' + lanes + ' lanes',
        duration + ' 分钟 · 并发峰值 ' + peak + ' · ' + lanes + ' 个通道',
      ],
      rows,
      100,
    )
  }
}

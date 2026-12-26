import { quantity, report, clean } from './kit.js'

export function create({ ctx, now = () => performance.now() }) {
  const stats = new WeakMap()
  // A reset drops the old map, so a completing call in that interval cannot leak into the new one.
  ctx.on('tools/execute', async (exec, next) => {
    const key = exec.agent?.session
    if (!key || typeof key !== 'object') return next()
    let table = stats.get(key)
    if (!table) stats.set(key, (table = new Map()))
    const id = clean(exec.name, 128)
    const name = table.has(id) || table.size < 128 ? id : '…'
    const start = now()
    let failure = true
    try {
      const response = await next()
      failure = response?.isError !== false
      return response
    } finally {
      const duration = Math.max(0, now() - start)
      const entry = table.get(name) || { calls: 0, bad: 0, ms: 0, peak: 0 }
      entry.calls++
      if (failure) entry.bad++
      entry.ms += duration
      entry.peak = Math.max(entry.peak, duration)
      table.set(name, entry)
    }
  })
  return async ({ op, agent }) => {
    const key = agent?.session
    if (op === 'clear') {
      stats.delete(key)
      return report(['Counters cleared for this session.', '当前会话的统计已清空。'])
    }
    const table = stats.get(key)
    if (!table?.size)
      return report(
        ['No completed calls in this session', '当前会话暂无已完成的工具调用'],
        [
          [
            'Use a tool in this session and refresh. Earlier calls are not replayed.',
            '请在本会话使用工具后刷新。不会回放之前的调用。',
          ],
        ],
      )
    let total = 0,
      errors = 0
    for (const e of table.values()) {
      total += e.calls
      errors += e.bad
    }
    const ms = (n) => (n > 0 && n < 1 ? '<1 ms' : Math.round(n) + ' ms')
    const rows = [...table.entries()]
      .sort((a, b) => b[1].ms - a[1].ms)
      .slice(0, 20)
      .map(([id, x]) => {
        const label = id === '…' ? ['Other tools', '其他工具'] : [id, id]
        return [
          label[0] +
            ' · ' +
            quantity(x.calls, 'call') +
            ' · ' +
            x.bad +
            ' failed · ' +
            ms(x.ms) +
            ' total · ' +
            ms(x.peak) +
            ' max',
          label[1] +
            ' · ' +
            x.calls +
            ' 次 · ' +
            x.bad +
            ' 次失败 · 共 ' +
            ms(x.ms) +
            ' · 最长 ' +
            ms(x.peak),
        ]
      })
    rows.push([
      'Top 20 by total time. Nested calls can overlap.',
      '按累计时间列出前 20 项，嵌套调用可能重叠。',
    ])
    return report(
      [
        quantity(total, 'call') + ' · ' + quantity(errors, 'failure') + ' · cumulative time',
        total + ' 次调用 · ' + errors + ' 次失败 · 累计耗时',
      ],
      rows,
    )
  }
}

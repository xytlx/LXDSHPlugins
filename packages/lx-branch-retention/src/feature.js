import { clean, expect, limited, MiB, parts } from './limits.js'
import { parseTable } from './tabular.js'
export function create() {
  return async ({ files, arg }) => {
    const records = parseTable(await files.text(parts(arg, 1)[0], MiB), '\t')
    expect(
      records.length && records.every((r) => r.length === 5),
      'Use the five-field TSV format shown in Help.',
      '请使用帮助中的五列制表符清单。',
    )
    const rows = [],
      ids = new Set()
    let synced = 0
    for (const [head, name, upstream, status, path] of records) {
      expect(
        name && name.trim() === name && !ids.has(name),
        'Branch names must be unique.',
        '分支名必须唯一。',
      )
      ids.add(name)
      let reason
      if (head === '*') reason = ['current branch', '当前分支']
      else if (path) reason = ['in another worktree', '其他工作树已占用']
      else if (head.trim()) reason = ['unknown marker', '未知标志']
      else if (!upstream) reason = ['no upstream', '无上游']
      else if (status === 'gone') reason = ['upstream gone', '上游已消失']
      else if (status === '') {
        reason = ['synced · review only', '同步 · 仅供复核']
        synced++
      } else {
        const m = /^(?:ahead (\d+)(?:, behind (\d+))?|behind (\d+))$/u.exec(status)
        reason = m
          ? [status, '领先 ' + (m[1] ?? 0) + ' · 落后 ' + (m[2] ?? m[3] ?? 0)]
          : ['unknown tracking status', '跟踪状态未知']
      }
      rows.push(reason.map((s) => clean(name) + ' · ' + s))
    }
    return limited(
      [
        rows.length + ' branches · ' + synced + ' synced candidates · no deletion',
        rows.length + ' 个分支 · ' + synced + ' 个同步候选 · 不执行删除',
      ],
      rows,
    )
  }
}

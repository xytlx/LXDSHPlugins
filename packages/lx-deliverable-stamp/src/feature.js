import { createHash } from 'node:crypto'
import { quantity, problem, segments, report, clean, validateFile } from './kit.js'

export function create() {
  const receipts = new WeakMap(),
    proposed = new WeakMap()
  return async ({ op, arg, files, agent, user, signal }) => {
    if (op === 'clear' && user) {
      receipts.delete(agent)
      proposed.delete(agent)
      return report(['Receipt cleared.', '清单已清除。'])
    }
    if (op === 'save' && user) {
      const next = proposed.get(agent)
      if (!next || Date.now() >= next.until)
        problem('Run a complete manual check first.', '请先手动检查一组可读文件。')
      receipts.set(agent, next.map)
      proposed.delete(agent)
      return report(
        [
          'Receipt saved · ' + quantity(next.map.size, 'file'),
          '清单已保存 · ' + next.map.size + ' 份文件',
        ],
        [['Run the same check again before delivery.', '交付前请再次检查相同的一组文件。']],
      )
    }
    if (op !== 'check') problem('Run a manual check first.', '请先手动检查。')
    if (user) proposed.delete(agent)
    const names = segments(arg, 12).map(validateFile)
    if (new Set(names).size !== names.length) problem('Remove duplicate paths.', '请移除重复路径。')
    const base = user ? receipts.get(agent) : undefined,
      map = new Map(),
      rows = []
    let changed = 0,
      missing = 0
    for (const name of names) {
      signal.throwIfAborted()
      const id = clean(name, 90)
      let buf
      try {
        buf = await files.bytes(name, 8388608)
      } catch {
        signal.throwIfAborted()
        missing++
        rows.push(['Unavailable · ' + id, '不可用 · ' + id])
        continue
      }
      const hash = createHash('sha256').update(buf).digest('hex')
      map.set(name, hash)
      const suffix = ' · ' + id + '  ·  ' + buf.length + ' B  ·  ' + hash.slice(0, 12)
      let status = ['Checked', '已检查']
      if (base) {
        if (!base.has(name)) status = ['New', '新增']
        else if (base.get(name) !== hash) {
          changed++
          status = ['Changed', '内容变化']
        } else status = ['Unchanged', '未变']
      }
      rows.push([status[0] + suffix, status[1] + suffix])
    }
    if (!map.size)
      problem(
        'No files could be read. Verify the paths, permissions and sizes.',
        '没有可读文件。请核对路径、权限和文件大小。',
      )
    if (base)
      for (const name of base.keys())
        if (!names.includes(name))
          rows.push(['Not checked · ' + clean(name, 90), '未复查 · ' + clean(name, 90)])
    if (missing)
      rows.push([
        'Check missing files, access and the size limits. Saving is disabled for an incomplete check.',
        '请核对缺件、权限和大小限制。检查不完整，无法保存。',
      ])
    else if (user) {
      proposed.set(agent, { map, until: Date.now() + 600000 })
      rows.push([
        'Save within 10 minutes to use these files as the baseline.',
        '10 分钟内点击保存，可将本次结果设为基线。',
      ])
    }
    return report(
      base
        ? [
            changed + ' changed · ' + missing + ' unavailable · SHA-256',
            changed + ' 份变化 · ' + missing + ' 份不可用 · SHA-256',
          ]
        : [
            (user ? 'No baseline · ' : '') + quantity(map.size, 'file') + ' checked · SHA-256',
            (user ? '暂无基线 · ' : '') + '已检查 ' + map.size + ' 份文件 · SHA-256',
          ],
      rows,
    )
  }
}

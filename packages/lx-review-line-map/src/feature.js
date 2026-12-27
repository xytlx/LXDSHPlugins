import { clean, expect, parts, count, report } from './limits.js'
import { changes } from './changes.js'
function locate(line, file) {
  const label = 'L' + line + ' → '
  if (file.after === null) return [label + 'removed file', label + '文件已移除']
  if (file.binary) return [label + 'binary, review manually', label + '二进制，需人工定位']
  let offset = 0
  for (const e of file.edits) {
    if (line <= e.before) break
    if (line <= e.before + e.removed) {
      if (!e.added) return [label + 'removed', label + '已移除']
      const range = 'L' + (e.after + 1) + (e.added > 1 ? '–L' + (e.after + e.added) : '')
      return [label + 'replaced · review ' + range, label + '已替换 · 复核 ' + range]
    }
    offset += e.added - e.removed
  }
  const out = label + 'L' + (line + offset)
  return [out, out]
}
export function create() {
  return async ({ files, arg }) => {
    const [patch, path, n] = parts(arg, 3)
    const requested = n.split(',').map((v) => count(v.trim(), 999999999))
    expect(requested.length <= 100)
    const matches = (await changes(files, patch)).filter((f) => f.before === path)
    expect(
      matches.length === 1,
      'Specify a unique old file path in this patch.',
      '请指定补丁中唯一的原文件路径。',
    )
    const [file] = matches,
      title = clean(path) + ' → ' + clean(file.after ?? '∅')
    return report(
      ['Line map · ' + title, '行号映射 · ' + title],
      requested.map((line) => locate(line, file)),
    )
  }
}

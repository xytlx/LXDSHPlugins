import { posix, win32 } from 'node:path'
import { clean, problem, report, segments } from './kit.js'

function fullPath(s) {
  if (s.length > 4096 || /[\x00-\x1f"]/u.test(s)) return null
  if (/^[a-zA-Z]:[\\/]/u.test(s)) {
    const p = win32.normalize(s).replaceAll('\\', '/').toLowerCase()
    return p.length > 3 ? p.replace(/\/$/u, '') : p
  }
  if (!s.startsWith('/') || s.startsWith('//')) return null
  return posix.normalize(s).replace(/\/$/u, '') || '/'
}
const invalid = () =>
  problem(
    'Provide a UTF-8 worktree list --porcelain snapshot and an absolute path separated by |.',
    '请提供 UTF-8 格式的 worktree list --porcelain 快照与目标绝对路径，以 | 分隔。',
  )
export function create() {
  return async ({ files, arg }) => {
    const [listing, value] = segments(arg, 2)
    const target = value && fullPath(value)
    if (!target) invalid()
    const data = await files.text(listing, 1024 * 1024)
    const trees = []
    let item
    for (const line of data.split(/\r\n|\n/u)) {
      if (!line) {
        item = null
        continue
      }
      if (line.startsWith('worktree ')) {
        if (trees.length >= 2048) invalid()
        const dir = fullPath(line.slice(9))
        if (!dir) invalid()
        item = { dir, locked: false, prunable: false, states: [] }
        trees.push(item)
        continue
      }
      if (!item) invalid()
      if (line === 'detached' || line === 'bare') {
        item.states.push(line === 'bare' ? ['Bare', '裸仓库'] : ['Detached HEAD', '游离 HEAD'])
      } else if (line.startsWith('branch refs/heads/') && line.length > 18) {
        const branch = clean(line.slice(18))
        item.states.push([branch, branch])
      } else if (/^locked(?: |$)/u.test(line)) item.locked = true
      else if (/^prunable(?: |$)/u.test(line)) item.prunable = true
      else if (!/^HEAD [A-Fa-f0-9]+$/u.test(line)) invalid()
    }
    if (!trees.length) invalid()
    const hits = trees
      .filter(({ dir }) => target === dir || target.startsWith(dir.endsWith('/') ? dir : dir + '/'))
      .sort((a, b) => b.dir.length - a.dir.length)
    if (!hits.length) return report(['No matching worktree', '没有命中的工作树'])
    const root = hits[0]
    if (hits[1]?.dir === root.dir || root.states.length !== 1)
      return report(['Ambiguous or incomplete worktree record', '工作树记录不唯一或不完整'])
    const flags = [...root.states]
    if (root.locked) flags.push(['locked', '已锁定'])
    if (root.prunable) flags.push(['prunable', '可清理'])
    const detail = [0, 1].map((k) => flags.map((v) => v[k]).join(' · '))
    return report(
      [
        'Deepest match · ' + hits.length + ' of ' + trees.length,
        '最深目录命中 · ' + hits.length + ' / ' + trees.length,
      ],
      [
        detail,
        [clean(root.dir, 164), clean(root.dir, 164)],
        ['Path comparison only. No worktree was opened.', '仅比较路径，未打开工作树。'],
      ],
    )
  }
}

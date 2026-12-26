import { clean, problem, report, validateFile } from './kit.js'
import { gitName } from './git-names.js'
const size = (n) =>
  n < 1024
    ? n + ' B'
    : n < 1048576
      ? (n / 1024).toFixed(1) + ' KiB'
      : (n / 1048576).toFixed(2) + ' MiB'
export function create() {
  return async ({ files, arg, signal }) => {
    const list = (await files.text(arg, 256 * 1024)).split(/\r\n|\n/u).filter(Boolean)
    if (list.length > 240)
      problem('Use up to 240 file names per list.', '每份清单最多 240 个文件名。')
    const names = new Set(),
      items = [],
      dirs = new Map()
    let missing = 0,
      unsafe = 0,
      dup = 0,
      total = 0
    for (const entry of list) {
      signal.throwIfAborted()
      let path
      try {
        path = validateFile(gitName(entry))
      } catch {
        unsafe++
        continue
      }
      if (names.has(path)) {
        dup++
        continue
      }
      names.add(path)
      let value
      try {
        value = (await files.info(path)).size
      } catch {
        signal.throwIfAborted()
        missing++
        continue
      }
      if (!Number.isSafeInteger(value) || value < 0 || !Number.isSafeInteger(total + value))
        problem('File sizes unavailable or too large.', '文件大小无法核实或总和过大。')
      const dir = path.includes('/') ? path.split('/')[0] : './'
      total += value
      dirs.set(dir, (dirs.get(dir) || 0) + value)
      items.push([path, value])
    }
    const top = (entries, count) =>
      [...entries]
        .sort((a, b) => b[1] - a[1])
        .slice(0, count)
        .map(([k, n]) => {
          const s =
            clean(k, 124) + ' · ' + size(n) + ' · ' + (total ? (n / total) * 100 : 0).toFixed(1) + '%'
          return [s, s]
        })
    return report(
      [items.length + ' files · ' + size(total), items.length + ' 个文件 · ' + size(total)],
      [
        [
          'Duplicates ' + dup + ' · unavailable ' + missing + ' · refused ' + unsafe,
          '重复 ' + dup + ' · 不可用 ' + missing + ' · 拒绝 ' + unsafe,
        ],
        ['Top directories · up to 6', '最大目录 · 前 6 项'],
        ...top(dirs, 6),
        ['Top files · up to 12', '最大文件 · 前 12 项'],
        ...top(items, 12),
      ],
    )
  }
}

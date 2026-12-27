import { parts } from './limits.js'
import { changes } from './changes.js'
import { bar, chart, same, round } from './charts.js'
export function create() {
  return async ({ files, arg }) => {
    const list = await changes(files, parts(arg, 1)[0])
    const folders = new Map()
    let plus = 0,
      minus = 0,
      binary = 0,
      moved = 0
    for (const f of list) {
      plus += f.added
      minus += f.removed
      if (f.binary) binary++
      if (f.move === 'rename') moved++
      const dir = f.name.includes('/') ? f.name.slice(0, f.name.lastIndexOf('/') + 1) : './'
      const rec = folders.get(dir) ?? { name: dir, added: 0, removed: 0, folder: true }
      rec.added += f.added
      rec.removed += f.removed
      folders.set(dir, rec)
    }
    const total = plus + minus
    const size = (x) => x.added + x.removed
    const sort = (a, b) => size(b) - size(a)
    function row(f) {
      const tag = f.folder
        ? ['folder', '目录']
        : f.binary
          ? ['binary', '二进制']
          : f.move === 'rename'
            ? ['rename', '改名']
            : size(f)
              ? ['text', '文本']
              : ['metadata', '元数据']
      const share = total ? round((100 * size(f)) / total) + '%' : '—'
      const text = '+' + f.added + ' / −' + f.removed + ' · ' + share
      return bar(same(f.name), size(f), ['lines', '行'], tag, same(text))
    }
    const dirs = [...folders.values()].sort(sort)
    const rows = dirs.slice(0, 20).map(row)
    if (dirs.length > 20) rows.push(['Top 20 folders shown.', '仅列前 20 个目录。'])
    rows.push(...list.sort(sort).map(row))
    const volume = '+' + plus + ' · −' + minus
    return chart(
      [
        volume + ' · ' + binary + ' binary · ' + moved + ' renamed · ' + dirs.length + ' folders',
        volume + ' · 二进制 ' + binary + ' · 改名 ' + moved + ' · 目录 ' + dirs.length,
      ],
      rows,
    )
  }
}

import { history, natural } from './history.js'
import { clean, quantity, report, problem } from './kit.js'
export const create = history((events) => {
  const paths = new Map(),
    byName = new Map()
  let count = 0,
    skipped = 0
  for (const { type, d, seq } of events) {
    if (type !== 'deliverables/presented' || !Array.isArray(d.files)) continue
    for (const f of d.files) {
      if (count + skipped >= 5000)
        problem('Too many deliveries to compare in one window.', '该范围交付项过多，无法一次比对。')
      if (typeof f?.path !== 'string' || f.path.length > 4096 || !f.path.trim()) {
        skipped++
        continue
      }
      const path = f.path.replaceAll('\\', '/').replace(/^[.]\//u, '')
      const base = path.split(/[?#]/u, 1)[0].split('/').at(-1)
      if (!base) {
        skipped++
        continue
      }
      const name = clean(base, 88)
      const prev = paths.get(path)
      paths.set(path, { name, n: (prev?.n || 0) + 1, turn: natural(d.turn) ? d.turn : '?', seq })
      if (!prev) byName.set(name, (byName.get(name) || 0) + 1)
      count++
    }
  }
  if (!paths.size) return report(['No files recorded as delivered here.', '范围内未见已呈交的文件。'])
  const rows = [...paths.values()]
    .sort((a, b) => b.seq - a.seq)
    .map((f) => {
      const s = f.name + ' · ×' + f.n + ' · T' + f.turn + ' · @' + f.seq
      const same = byName.get(f.name) > 1
      return [s + (same ? ' · same name, different paths' : ''), s + (same ? ' · 同名异址' : '')]
    })
  rows.unshift([
    'Last delivery by recorded path. No file was opened. Skipped ' + skipped + ' entries.',
    '按记录路径列出最后一次呈交，未打开文件。跳过 ' + skipped + ' 项。',
  ])
  return report(
    [
      quantity(paths.size, 'path') + ' · ' + quantity(count, 'delivery', 'deliveries'),
      paths.size + ' 个路径 · 共 ' + count + ' 次呈交',
    ],
    rows,
  )
})

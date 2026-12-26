import { openOffice, relations, invalid } from './office-parts.js'
import { report, clean } from './kit.js'

const types = [
  ['Missing', '缺少部件'],
  ['Unresolved', '未解析'],
  ['External media', '外部媒体'],
  ['Other external', '其他外部'],
  ['Hyperlink', '普通链接'],
  ['Internal', '内部有效'],
  ['Missing source', '缺少来源'],
]
function sourceOf(part) {
  if (part === '_rels/.rels') return ''
  const marker = '_rels/',
    pos = part.lastIndexOf(marker)
  if (pos < 0 || (pos && part[pos - 1] !== '/')) return null
  const name = part.slice(pos + marker.length, -5)
  if (!name || name.includes('/')) return null
  return part.slice(0, pos) + name
}
function classify(link) {
  if (link.external) {
    if (link.kind === 'hyperlink') return 4
    return ['media', 'image', 'audio', 'video', 'audioFile', 'videoFile'].includes(link.kind) ? 2 : 3
  }
  if (!link.path) return 1
  return link.found ? 5 : 0
}
export function create() {
  return async ({ files, arg, signal }) => {
    const pkg = await openOffice(files, arg, ['docx', 'pptx', 'xlsx'])
    const counts = types.map(() => 0),
      rows = types.map(() => [])
    let total = 0,
      sets = 0
    function add(i, src, id = '') {
      counts[i]++
      if (i === 5 || rows[i].length >= 12) return
      const tag = clean(src || '/', 88) + (id ? ' · ' + clean(id, 36) : '')
      rows[i].push(types[i].map((s) => s + ' · ' + tag))
    }
    for (const name of pkg.names()) {
      if (!name.endsWith('.rels')) continue
      signal.throwIfAborted()
      const source = sourceOf(name)
      if (source === null) {
        add(1, name)
        continue
      }
      if (source && !pkg.has(source)) add(6, source)
      sets++
      for (const link of relations(pkg, source).values()) {
        if (++total > 60000) invalid()
        add(classify(link), source, link.id)
      }
    }
    const result = [...rows[6], ...rows.slice(0, 5).flat()].slice(0, 28)
    if (total - counts[5] + counts[6] > result.length)
      result.push(['Showing up to 28 findings.', '仅展示最多 28 项。'])
    if (!sets)
      result.push(['No relationship files found. Check the package.', '未发现关系文件，请核实归档。'])
    const summary = (order) =>
      [0, 1].map((k) => order.map((i) => types[i][k] + ' ' + counts[i]).join(' · '))
    return report(summary([0, 1, 2]), [summary([4, 3, 5, 6]), ...result])
  }
}

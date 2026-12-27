import { parts, invalid } from './office-zip.js'
import { scan } from './office-xml.js'
import { problem } from './kit.js'
export { scan, invalid }

const main = { docx: 'word/document.xml', xlsx: 'xl/workbook.xml', pptx: 'ppt/presentation.xml' }
export async function openOffice(files, path, types) {
  const type = path.split('.').at(-1).toLowerCase()
  if (!types.includes(type))
    problem(
      'Enter a supported file name ending in ' + types.join(' / ') + '.',
      '请输入后缀为 ' + types.join(' / ') + ' 的受支持文件名。',
    )
  const pkg = parts(await files.bytes(path, 20 * 1024 * 1024))
  if (!pkg.has(main[type])) invalid()
  return pkg
}
export function relPath(source) {
  if (!source) return '_rels/.rels'
  const i = source.lastIndexOf('/') + 1
  return source.slice(0, i) + '_rels/' + source.slice(i) + '.rels'
}
export function target(source, value) {
  if (!value || value.length > 4096 || value.startsWith('//') || value.includes('?')) return null
  let uri = value.split('#', 1)[0]
  if (!uri) return source || null
  if (/%2f|%5c/iu.test(uri)) return null
  try {
    uri = decodeURIComponent(uri)
  } catch {
    return null
  }
  if (/[:\\\0-\x1f]/u.test(uri)) return null
  const path = uri.startsWith('/') ? [] : source.split('/').slice(0, -1)
  for (const part of uri.split('/')) {
    if (!part || part === '.') continue
    if (part === '..') {
      if (!path.length) return null
      path.pop()
    } else path.push(part)
  }
  return path.join('/') || null
}
export function relations(pkg, source) {
  const part = relPath(source),
    result = new Map()
  if (!pkg.has(part)) return result
  scan(pkg.read(part), 'Relationships', (k, a, parents) => {
    if (k !== 'Relationship' || parents.length !== 1) return
    const id = a.Id,
      kind = a.Type?.split('/').at(-1)
    if (!id || !kind || id.length > 256 || result.has(id) || result.size >= 16000) invalid()
    const external = a.TargetMode === 'External'
    const path =
      external || (a.TargetMode && a.TargetMode !== 'Internal') ? null : target(source, a.Target)
    result.set(id, { id, kind, external, path, found: !!path && pkg.has(path) })
  })
  return result
}
export const yes = (v) => ['true', 'on', '1'].includes(v)

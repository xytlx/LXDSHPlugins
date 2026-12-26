import { win32, posix } from 'node:path'
import { report, problem } from './kit.js'
const bad = () =>
  problem(
    'Select a valid JSONC workspace with a folders array.',
    '请选择含 folders 数组的有效 JSONC 工作区文件。',
  )
function decode(source) {
  let out = '',
    quote = false
  for (let i = 0; i < source.length; i++) {
    const c = source[i]
    if (quote && c === '\\') {
      out += source.slice(i, i + 2)
      i++
      continue
    }
    if (c === '"') quote = !quote
    if (!quote && source.startsWith('//', i)) {
      while (i < source.length && !/[\r\n]/u.test(source[i])) i++
      out += ' '
    } else if (!quote && source.startsWith('/*', i)) {
      const end = source.indexOf('*/', i + 2)
      if (end < 0) bad()
      i = end + 1
      out += ' '
    } else if (!quote && /[\]}]/u.test(c)) {
      if (out.trimEnd().endsWith(',')) out = out.trimEnd().slice(0, -1)
      out += c
    } else out += c
  }
  try {
    return JSON.parse(out)
  } catch {
    bad()
  }
}
function classify(f) {
  let s = f?.path
  if (f?.uri !== undefined) {
    if (typeof f.uri !== 'string' || s !== undefined) return 'invalid'
    if (!/^file:/iu.test(f.uri)) return 'remote'
    try {
      const url = new URL(f.uri)
      if (url.hostname) return 'remote'
      s = decodeURIComponent(url.pathname).replace(/^\/([A-Za-z]:\/)/u, '$1')
    } catch {
      return 'invalid'
    }
  }
  if (typeof s !== 'string' || !s.trim() || s.length > 2048 || /[\x00-\x1f]/u.test(s))
    return 'invalid'
  if (/\$\{|%[a-z_]+%|^~/iu.test(s)) return 'variable'
  if (/^(?:[a-z][a-z+.-]+:|[\\\/]{2})/iu.test(s)) return 'remote'
  if (/^[a-z]:($|[^\\/])/iu.test(s) || s.startsWith('\\')) return 'invalid'
  const drive = /^[A-Za-z]:[\\/]/u.test(s)
  const path = drive
    ? win32.normalize(s).toLowerCase().replaceAll('\\', '/')
    : posix.normalize(s.replaceAll('\\', '/'))
  const pathKey = path.replace(/\/$/u, '') || '/'
  const type = drive ? 'drive' : path.startsWith('/') ? 'absolute' : 'relative'
  return { type, path: pathKey }
}
function deeper(parent, child) {
  if (parent === '.') return !child.startsWith('../') && child !== '..' && child !== '.'
  if (parent === '/') return child !== '/'
  if (child === parent) return false
  return (
    child.startsWith(parent + '/') &&
    !child.slice(parent.length + 1).startsWith('..' + '/') &&
    child !== parent + '/..'
  )
}
export function create() {
  return async ({ files, arg }) => {
    const list = decode(await files.text(arg, 512 * 1024))?.folders
    if (!Array.isArray(list) || list.length > 500) bad()
    const roots = [],
      seen = new Map(),
      rows = []
    let duplicate = 0,
      nested = 0,
      remote = 0,
      variable = 0,
      invalid = 0
    for (const [i, item] of list.entries()) {
      const n = i + 1,
        tag = '#' + n + ' · '
      const r = classify(item)
      if (r === 'remote') {
        remote++
        rows.push([tag + 'remote or URI', tag + '远程或 URI'])
        continue
      }
      if (r === 'variable') {
        variable++
        rows.push([tag + 'unresolved variable', tag + '未展开变量'])
        continue
      }
      if (r === 'invalid') {
        invalid++
        rows.push([tag + 'invalid entry', tag + '格式异常'])
        continue
      }
      const k = r.type + '|' + r.path
      if (seen.has(k)) {
        duplicate++
        rows.push([tag + 'duplicate of #' + seen.get(k), tag + '重复 #' + seen.get(k)])
        continue
      }
      seen.set(k, n)
      roots.push({ ...r, n })
    }
    for (const root of roots) {
      const parent = roots
        .filter((p) => p.type === root.type && deeper(p.path, root.path))
        .sort((a, b) => b.path.length - a.path.length)[0]
      if (!parent) continue
      nested++
      rows.push(['#' + root.n + ' · inside #' + parent.n, '#' + root.n + ' · 嵌套于 #' + parent.n])
    }
    const tail = rows.length > 16 ? [['Showing 16 findings.', '显示前 16 个问题。']] : []
    return report(
      [duplicate + ' duplicates · ' + nested + ' nested', '重复 ' + duplicate + ' · 嵌套 ' + nested],
      [
        [
          'Local ' +
            roots.length +
            ' · remote ' +
            remote +
            ' · variables ' +
            variable +
            ' · invalid ' +
            invalid,
          '本地 ' + roots.length + ' · 远程 ' + remote + ' · 变量 ' + variable + ' · 异常 ' + invalid,
        ],
        ...rows.slice(0, 16),
        ...tail,
        [
          'Lexical preview only. Drive letters ignore case. Relative roots are compared separately.',
          '仅核对路径文本。盘符路径忽略大小写，相对目录单独比较。',
        ],
      ],
    )
  }
}

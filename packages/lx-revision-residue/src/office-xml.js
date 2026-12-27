import { invalid } from './office-zip.js'

const entities = { amp: '&', apos: "'", quot: '"', lt: '<', gt: '>' }
function unescape(s) {
  if (!s.includes('&')) return s
  return s.replace(/&(#x[\da-fA-F]{1,6}|#\d{1,7}|amp|quot|apos|lt|gt);|&/gu, (_, v) => {
    if (!v) invalid()
    if (Object.hasOwn(entities, v)) return entities[v]
    const n = v.startsWith('#x') ? parseInt(v.slice(2), 16) : Number(v.slice(1))
    if (!n || n > 0x10ffff || (n >= 0xd800 && n <= 0xdfff)) invalid()
    return String.fromCodePoint(n)
  })
}
// Small non-expanding XML reader for conventional Office parts. Names
// are compared by local part. Attribute prefixes are preserved.
const local = (s) => s.slice(s.lastIndexOf(':') + 1)
export function scan(xml, root, onStart, onEnd = () => {}, onText = () => {}) {
  const parents = []
  if (/<!DOCTYPE|<!ENTITY|[\u0000-\u0008\u000b\u000c\u000e-\u001f]/iu.test(xml)) invalid()
  const stack = []
  const name = /[A-Za-z_][A-Za-z0-9:_.-]*/y,
    space = /\s*/y
  const attr = /([A-Za-z_][A-Za-z0-9:_.-]*)\s*=\s*(?:"([^"<]*)"|'([^'<]*)')/y
  let pos = 0,
    seen = false,
    open = 0
  function read(re) {
    re.lastIndex = pos
    const m = re.exec(xml)
    if (!m) invalid()
    pos = re.lastIndex
    return m
  }
  while (pos < xml.length) {
    let index = xml.indexOf('<', pos)
    if (index < 0) index = xml.length
    if (!stack.length && xml.slice(pos, index).trim()) invalid()
    if (stack.length && index > pos) onText(unescape(xml.slice(pos, index)), parents)
    if (index === xml.length) break
    pos = index + 1
    if (xml.startsWith('!--', pos) || xml[pos] === '?') {
      const close = xml[pos] === '?' ? '?>' : '-->'
      const j = xml.indexOf(close, pos + 1)
      if (j < 0) invalid()
      pos = j + close.length
      continue
    }
    if (xml[pos] === '/') {
      pos++
      const key = read(name)[0]
      read(space)
      if (xml[pos++] !== '>' || stack.pop() !== key) invalid()
      parents.pop()
      onEnd(local(key), parents)
      continue
    }
    const key = read(name)[0]
    if (++open > 120000 || stack.length >= 96 || key.length > 150) invalid()
    if (!stack.length) {
      if (seen || (Array.isArray(root) ? !root.includes(local(key)) : root !== local(key))) invalid()
      seen = true
    }
    const attributes = Object.create(null)
    let count = 0
    for (;;) {
      const gap = read(space)[0].length
      if (xml[pos] === '/' || xml[pos] === '>') break
      if (!gap || ++count > 128) invalid()
      const [, k, a, b] = read(attr)
      if (k.length > 150 || Object.hasOwn(attributes, k)) invalid()
      attributes[k] = unescape(a ?? b)
    }
    const empty = xml[pos] === '/'
    if (empty) pos++
    if (xml[pos++] !== '>') invalid()
    onStart(local(key), attributes, parents)
    if (empty) onEnd(local(key), parents)
    else {
      stack.push(key)
      parents.push(local(key))
    }
  }
  if (!seen || stack.length) invalid()
}

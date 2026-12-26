import { invalid } from './parts.js'

// Bounded, non-expanding reader for the conventional p:, a: and r: prefixes in PPTX.
// Text nodes are skipped. Only selected structural and style attributes are used.
export function scan(xml, root, onStart, onEnd = () => {}) {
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
      onEnd(key, stack)
      continue
    }
    const key = read(name)[0]
    if (++open > 120000 || stack.length >= 96 || key.length > 150) invalid()
    if (!stack.length) {
      if (seen || key !== root) invalid()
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
      attributes[k] = a ?? b
    }
    const empty = xml[pos] === '/'
    if (empty) pos++
    if (xml[pos++] !== '>') invalid()
    onStart(key, attributes, stack)
    if (empty) onEnd(key, stack)
    else stack.push(key)
  }
  if (!seen || stack.length) invalid()
}

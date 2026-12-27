import { problem } from './kit.js'
export const invalidName = () =>
  problem(
    'Invalid or incomplete Git path. Save a full UTF-8 text listing without NUL delimiters.',
    'Git 路径无效或不完整。请保存完整的 UTF-8 文本清单，不使用空字符分隔。',
  )
// Decode Git's C-quoted paths, including octal UTF-8 bytes. Keep
// delimiters inside quotes separate from Git's rename separator.
export function readName(source) {
  if (!source || source.length > 16384) invalidName()
  if (!source.startsWith('"')) return [source, '']
  const bytes = []
  const map = { a: 7, b: 8, t: 9, n: 10, v: 11, f: 12, r: 13, '"': 34, '\\': 92 }
  for (let i = 1; i < source.length; ) {
    const c = source[i]
    if (c === '"') {
      let value
      try {
        value = new TextDecoder('utf8', { fatal: true }).decode(new Uint8Array(bytes))
      } catch {
        invalidName()
      }
      if (!value || value.includes('\0')) invalidName()
      return [value, source.slice(i + 1)]
    }
    if (c === '\\') {
      const token = source[++i]
      if (Object.hasOwn(map, token)) {
        bytes.push(map[token])
        i++
        continue
      }
      const number = source.slice(i, i + 3)
      if (!/^[0-3][0-7]{2}$/u.test(number)) invalidName()
      bytes.push(parseInt(number, 8))
      i += 3
    } else {
      const cp = String.fromCodePoint(source.codePointAt(i))
      bytes.push(...Buffer.from(cp))
      i += cp.length
    }
  }
  invalidName()
}
export function gitName(value) {
  const [name, tail] = readName(value)
  if (tail) invalidName()
  return name
}

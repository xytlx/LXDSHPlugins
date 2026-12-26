import { quantity, report } from './kit.js'

// Point to the first byte of the sequence, including a truncated final character.
function invalidUtf8(bytes, start) {
  for (let i = start; i < bytes.length; ) {
    const x = bytes[i]
    if (x < 128) {
      i++
      continue
    }
    if (x < 194 || x > 244) return i
    const size = x < 224 ? 2 : x < 240 ? 3 : 4
    if (i + size > bytes.length) return i
    for (let k = 1; k < size; k++) if ((bytes[i + k] & 192) !== 128) return i
    const y = bytes[i + 1]
    if (
      (x === 224 && y < 160) ||
      (x === 237 && y >= 160) ||
      (x === 240 && y < 144) ||
      (x === 244 && y >= 144)
    )
      return i
    i += size
  }
  return -1
}
function invalidUtf16(buf, le) {
  const unit = (i) => (le ? buf.readUInt16LE(i) : buf.readUInt16BE(i))
  for (let i = 2; i < buf.length; i += 2) {
    if (i + 2 > buf.length) return i
    const w = unit(i)
    if (w >= 0xdc00 && w <= 0xdfff) return i
    if (w >= 0xd800 && w <= 0xdbff) {
      if (i + 4 > buf.length || unit(i + 2) < 0xdc00 || unit(i + 2) > 0xdfff) return i
      i += 2
    }
  }
  return -1
}
export function create() {
  return async ({ arg, files }) => {
    const buf = await files.bytes(arg, 4194304)
    if (!buf.length) return report(['Empty file · no encoding evidence', '文件为空 · 无法判断编码'])
    const prefix = buf.subarray(0, 4).toString('hex')
    if (['fffe0000', '0000feff'].includes(prefix)) {
      const type = prefix === 'fffe0000' ? 'UTF-32LE' : 'UTF-32BE'
      return report([type + ' BOM · decoding not attempted', type + ' 字节序标记 · 未进行解码'])
    }
    const le = prefix.startsWith('fffe'),
      be = prefix.startsWith('feff')
    const code = le ? 'UTF-16LE' : be ? 'UTF-16BE' : 'UTF-8'
    const offset = le || be ? 2 : prefix.startsWith('efbbbf') ? 3 : 0
    const invalid = le || be ? invalidUtf16(buf, le) : invalidUtf8(buf, offset)
    const mark = offset ? ['BOM', '有 BOM'] : ['no BOM', '无 BOM']
    if (invalid >= 0) {
      return report(
        ['Invalid ' + code + ' · byte offset ' + invalid, code + ' 无效序列 · 字节位置 ' + invalid],
        [
          [mark[0] + ' · ' + buf.length + ' B', mark[1] + ' · ' + buf.length + ' B'],
          [
            'Check the source encoding and whether the last character was truncated.',
            '请核对原始编码与文件末尾是否截断。',
          ],
        ],
      )
    }
    const text = new TextDecoder(code, { fatal: true, ignoreBOM: true }).decode(buf.subarray(offset))
    let both = 0,
      cr = 0,
      lf = 0,
      repl = 0,
      nul = 0
    for (let i = 0; i < text.length; i++) {
      if (text[i] === '\r') {
        if (text[i + 1] === '\n') {
          both++
          i++
        } else cr++
      } else if (text[i] === '\n') lf++
      else if (text[i] === '�') repl++
      else if (text[i] === '\0') nul++
    }
    const counts = 'CRLF ' + both + '  ·  LF ' + lf + '  ·  CR ' + cr
    const mixed = [both, lf, cr].filter(Boolean).length > 1
    const rows = [
      [counts, counts],
      [
        quantity(repl, 'replacement character') + ' · ' + nul + ' NUL',
        repl + ' 个替换字符 · ' + nul + ' 个空字节字符',
      ],
    ]
    if (nul)
      rows.push([
        'Contains NUL. Check for binary data or unmarked UTF-16.',
        '含 NUL，需排查二进制文件或无标记的 UTF-16。',
      ])
    return report(
      [
        code + ' · ' + mark[0] + ' · ' + buf.length + ' B' + (mixed ? ' · mixed line endings' : ''),
        code + ' · ' + mark[1] + ' · ' + buf.length + ' B' + (mixed ? ' · 混合换行' : ''),
      ],
      rows,
    )
  }
}

import { segments, problem, report, clean } from './kit.js'

function header(b) {
  const key = (at, n) => b.toString('latin1', at, at + n)
  if (b.length >= 33 && b.subarray(0, 16).toString('hex') === '89504e470d0a1a0a0000000d49484452')
    return ['PNG', b.readUInt32BE(16), b.readUInt32BE(20)]
  if (b.length >= 13 && ['GIF87a', 'GIF89a'].includes(key(0, 6)))
    return ['GIF', b.readUInt16LE(6), b.readUInt16LE(8)]
  if (b.length >= 25 && key(0, 4) === 'RIFF' && key(8, 4) === 'WEBP') {
    const type = key(12, 4)
    if (type === 'VP8X' && b.length >= 30 && b.readUInt32LE(16) === 10)
      return ['WebP', 1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)]
    if (type === 'VP8L' && b[20] === 47) {
      const w = b.readUInt32LE(21)
      return ['WebP', (w & 16383) + 1, ((w >>> 14) & 16383) + 1]
    }
    if (type === 'VP8 ' && b.length >= 30 && b.readUIntBE(23, 3) === 0x9d012a)
      return ['WebP', b.readUInt16LE(26) & 16383, b.readUInt16LE(28) & 16383]
  }
  if (b[0] === 0xff && b[1] === 0xd8) {
    let pos = 2
    while (pos + 4 <= b.length && b[pos] === 0xff) {
      while (b[pos] === 0xff) pos++
      const type = b[pos++]
      if (type === 0xda || type === 0xd9 || pos + 2 > b.length) break
      if (type === 1 || (type >= 0xd0 && type <= 0xd8)) continue
      const n = b.readUInt16BE(pos)
      if (n < 2 || pos + n > b.length) break
      if (n >= 8 && type >= 0xc0 && type <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(type))
        return ['JPEG', b.readUInt16BE(pos + 5), b.readUInt16BE(pos + 3)]
      pos += n
    }
  }
  return []
}
export function create() {
  return async ({ arg, files }) => {
    const paths = segments(arg, 13)
    let limit = 4 * 1024 * 1024
    const m = /^(\d+)\s*(B|KiB|MiB)$/iu.exec(paths[0])
    if (m) {
      limit = Number(m[1]) * { b: 1, kib: 1024, mib: 1048576 }[m[2].toLowerCase()]
      paths.shift()
    }
    if (!Number.isSafeInteger(limit) || !limit || !paths.length || paths.length > 12)
      problem('Use a positive budget and 1 to 12 images.', '请指定正整数预算和 1 至 12 张图片。')
    let total = 0
    const rows = []
    for (const [i, path] of paths.entries()) {
      const stat = await files.info(path)
      const buf = await files.bytes(path, 65536, true)
      const after = await files.info(path)
      if (stat.size !== after.size || stat.version !== after.version)
        problem('The image changed. Retry.', '图片已变化，请重新检查。')
      const [format, width, height] = header(buf)
      if (!width || !height || width > 0x7fffffff || height > 0x7fffffff)
        problem(
          'Image ' + (i + 1) + ': check the PNG, GIF, WebP or JPEG header within 64 KiB.',
          '第 ' + (i + 1) + ' 张图片格式不支持，或前 64 KiB 无有效尺寸。',
        )
      const value = Math.ceil(stat.size / 3) * 4
      total += value
      if (!Number.isSafeInteger(total)) problem('Image list is too large.', '图片清单过大。')
      const line =
        clean(path, 64) +
        '  ·  ' +
        format +
        '  ' +
        width +
        ' × ' +
        height +
        '  ·  ' +
        stat.size +
        ' B → ' +
        value +
        ' B'
      rows.push([line, line])
    }
    const delta = Math.abs(limit - total) + ' B'
    rows.push([
      'Base64 only. Allow room for the other request fields.',
      '仅计 Base64，请为其他请求字段留出余量。',
    ])
    return report(
      [
        'Payload ' + total + ' B · ' + delta + (total > limit ? ' over' : ' left'),
        '载荷 ' + total + ' B · ' + (total > limit ? '超出 ' : '剩余 ') + delta,
      ],
      rows,
    )
  }
}

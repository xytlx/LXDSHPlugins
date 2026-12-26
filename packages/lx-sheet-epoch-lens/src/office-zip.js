import { inflateRawSync, crc32 } from 'node:zlib'
import { problem } from './kit.js'

const partLimit = 4 * 1024 * 1024
export const invalid = () =>
  problem(
    'Check the Office file format, XML and size limits. Use an intact, unencrypted copy.',
    '请核对办公文件格式、XML 与大小限制，并使用完整且未加密的副本。',
  )
const check = (ok) => {
  if (!ok) invalid()
}
const decode = (bytes) => {
  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(bytes)
  } catch {
    invalid()
  }
}
// Read only in-memory central directory entries. No extraction and no package-provided paths on disk.
export function parts(buf) {
  check(Buffer.isBuffer(buf) && buf.length >= 22 && buf.length <= 20971520)
  const word = (i) => buf.readUInt16LE(i)
  const long = (i) => buf.readUInt32LE(i)
  let end = buf.length - 22
  const stop = Math.max(0, end - 65535)
  while (end >= stop && (long(end) !== 0x06054b50 || end + 22 + word(end + 20) !== buf.length)) end--
  check(end >= stop && word(end + 4) === 0 && word(end + 6) === 0)
  const count = word(end + 10),
    start = long(end + 16),
    dirSize = long(end + 12)
  check(count > 0 && count <= 2500 && count === word(end + 8) && start + dirSize === end)
  const entries = new Map(),
    ranges = []
  let cursor = start
  for (let i = 0; i < count; i++) {
    check(cursor + 46 <= end && long(cursor) === 0x02014b50)
    const flags = word(cursor + 8),
      method = word(cursor + 10)
    const crc = long(cursor + 16),
      size = long(cursor + 24),
      packed = long(cursor + 20)
    const n = word(cursor + 28),
      extra = word(cursor + 30),
      comment = word(cursor + 32)
    const from = long(cursor + 42),
      next = cursor + 46 + n + extra + comment
    check(
      next <= end &&
        n > 0 &&
        n <= 1024 &&
        !(flags & 0x2041) &&
        word(cursor + 34) === 0 &&
        from + 30 <= start &&
        [0, 8].includes(method),
    )
    const bytes = buf.subarray(cursor + 46, cursor + 46 + n)
    const key = decode(bytes)
    check(
      !key.startsWith('/') &&
        !key.includes('//') &&
        !/[\0\\:]/u.test(key) &&
        !key.split('/').some((t) => t === '..' || t === '.') &&
        !entries.has(key),
    )
    check(
      long(from) === 0x04034b50 &&
        word(from + 6) === flags &&
        word(from + 8) === method &&
        word(from + 26) === n,
    )
    check(buf.subarray(from + 30, from + 30 + n).equals(bytes))
    if (!(flags & 8))
      check(long(from + 14) === crc && long(from + 18) === packed && long(from + 22) === size)
    const data = from + 30 + n + word(from + 28)
    check(data + packed <= start && size < 0xffffffff)
    ranges.push([from, data + packed])
    entries.set(key, { crc, size, packed, data, method })
    cursor = next
  }
  check(cursor === end && entries.has('[Content_Types].xml'))
  ranges.sort((a, b) => a[0] - b[0])
  for (let i = 1; i < ranges.length; i++) check(ranges[i][0] >= ranges[i - 1][1])
  let limit = 24 * 1024 * 1024
  function read(name) {
    const entry = entries.get(name)
    check(entry && entry.size > 0 && entry.size <= partLimit && entry.size <= limit)
    const { crc, size, packed, data, method } = entry
    limit -= size
    const raw = buf.subarray(data, data + packed)
    let body
    try {
      body = method === 0 ? raw : inflateRawSync(raw, { maxOutputLength: size })
    } catch {
      invalid()
    }
    check(body.length === size && crc32(body) === crc)
    return decode(body)
  }
  return { read, has: (name) => entries.has(name), names: () => entries.keys() }
}

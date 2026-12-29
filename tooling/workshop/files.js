// UTF-8 JSONL can split inside a code point. Corrupt records stay isolated.
export async function* lines(blob, chunk = 262144) {
  const decoder = new TextDecoder('utf8', { fatal: true })
  let pieces = [],
    bytes = 0
  function append(a) {
    bytes += a.length
    if (bytes <= 8388608) pieces.push(a)
  }
  function finish() {
    try {
      if (bytes > 8388608) return '\0'
      const a = new Uint8Array(bytes)
      let at = 0
      for (const p of pieces) {
        a.set(p, at)
        at += p.length
      }
      return decoder.decode(a)
    } catch {
      return '\0'
    } finally {
      pieces = []
      bytes = 0
    }
  }
  for (let i = 0; i < blob.size; i += chunk) {
    const a = new Uint8Array(await blob.slice(i, i + chunk).arrayBuffer())
    let start = 0
    for (let j = 0; j < a.length; j++)
      if (a[j] === 10) {
        append(a.subarray(start, j))
        yield finish()
        start = j + 1
      }
    if (start < a.length) append(a.subarray(start))
  }
  if (bytes) yield finish()
}
export async function zip(files) {
  const enc = new TextEncoder(),
    local = [],
    entries = [],
    seen = new Set()
  let offset = 0,
    central = 0
  function header(...fields) {
    const buf = new Uint8Array(fields.reduce((sum, f) => sum + (Array.isArray(f) ? 4 : 2), 0))
    const d = new DataView(buf.buffer)
    let i = 0
    for (const f of fields)
      if (Array.isArray(f)) {
        d.setUint32(i, f[0], true)
        i += 4
      } else {
        d.setUint16(i, f, true)
        i += 2
      }
    return buf
  }
  const crcTable = Uint32Array.from({ length: 256 }, (_, n) => {
    for (let i = 0; i < 8; i++) n = (n >>> 1) ^ (n & 1 ? 0xedb88320 : 0)
    return n
  })
  for (const [key, value] of Object.entries(files)) {
    const name = enc.encode(key),
      id = key.normalize('NFC').toLowerCase()
    if (
      seen.has(id) ||
      name.length > 4096 ||
      seen.size >= 10000 ||
      key
        .split('/')
        .some(
          (s) => !s || /[. ]$|[\\:<>"?*|\x00-\x1f]|^(con|aux|prn|nul|com\d|lpt\d)(\.|$)/i.test(s),
        )
    )
      throw Error('Invalid archive entry')
    seen.add(id)
    const blob = new Blob([value])
    if (offset + blob.size > 268435456) throw Error('Archive exceeds 256 MiB')
    let crc = -1
    for (let i = 0; i < blob.size; i += 1048576) {
      const a = new Uint8Array(await blob.slice(i, i + 1048576).arrayBuffer())
      for (const byte of a) crc = (crc >>> 8) ^ crcTable[(crc ^ byte) & 255]
    }
    const meta = [20, 2048, 0, 0, 33, [~crc], [blob.size], [blob.size], name.length, 0]
    const l = header([0x04034b50], ...meta),
      c = header([0x02014b50], 20, ...meta, 0, 0, 0, [0], [offset])
    local.push(l, name, blob)
    entries.push(c, name)
    offset += l.length + name.length + blob.size
    central += c.length + name.length
  }
  return new Blob(
    [
      ...local,
      ...entries,
      header([0x06054b50], 0, 0, seen.size, seen.size, [central], [offset], 0),
    ],
    { type: 'application/zip' },
  )
}

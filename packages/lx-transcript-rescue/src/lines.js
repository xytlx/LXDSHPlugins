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

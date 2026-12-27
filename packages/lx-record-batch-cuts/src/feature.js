import { count, limited, MiB, parts, smaller } from './limits.js'
export function create() {
  return async ({ files, arg }) => {
    const [path, max] = parts(arg, 2),
      cap = count(max, 8 * MiB)
    const buf = await files.bytes(path, 8 * MiB),
      decoder = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true })
    const labels = [
      ['Batch', '批次'],
      ['Blank', '空行'],
      ['Invalid', '无效'],
      ['Oversize', '超限'],
    ]
    let from = 0,
      line = 0,
      start = -1,
      first = 0,
      ok = 0,
      bad = 0,
      groups = 0
    const rows = []
    function add(type, a, b, i, j = i) {
      const s = ' L' + i + (i === j ? '' : '–' + j) + ' · [' + a + ',' + b + ') · ' + (b - a) + ' B'
      rows.push(labels[type].map((x) => x + s))
    }
    function flush() {
      if (start < 0) return
      add(0, start, from, first, line - 1)
      groups++
      start = -1
    }
    while (from < buf.length) {
      if (++line > 50000) smaller()
      const lf = buf.indexOf(10, from),
        end = lf < 0 ? buf.length : lf + 1
      let status = 0
      try {
        const text = decoder.decode(buf.subarray(from, end))
        const raw = from === 0 ? text.replace(/^\uFEFF/u, '') : text
        if (!raw.trim()) status = 1
        else {
          JSON.parse(raw)
          if (end - from > cap) status = 3
        }
      } catch {
        status = 2
      }
      if (status || (start >= 0 && end - start > cap)) flush()
      if (status) {
        bad++
        add(status, from, end, line)
      } else {
        ok++
        if (start < 0) {
          start = from
          first = line
        }
      }
      from = end
    }
    line++
    flush()
    return limited(
      [
        groups + ' batches · ' + ok + ' valid · ' + bad + ' isolated · ' + buf.length + ' bytes',
        groups + ' 批 · 有效 ' + ok + ' · 隔离 ' + bad + ' · ' + buf.length + ' 字节',
      ],
      rows,
      100,
    )
  }
}

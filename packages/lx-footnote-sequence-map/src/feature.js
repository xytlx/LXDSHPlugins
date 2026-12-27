import { expect, limited, parts, withData } from './limits.js'
import { lines, escaped } from './markup.js'
export function create() {
  return async ({ files, arg }) => {
    const text = await files.text(parts(arg, 1)[0], 32768)
    const linesIn = text.split(/\r\n?|\n/u),
      breaks = text.match(/\r\n?|\n/gu) ?? []
    const records = lines(text)
    const defs = new Map(),
      positions = [],
      usage = new Map(),
      problems = [],
      spans = new Map()
    for (const { mask, n } of records) {
      const def = /^ {0,3}\[\^([^\]\s]{1,100})\]:/u.exec(mask)
      if (def) {
        const key = def[1].toLowerCase()
        if (defs.has(key)) problems.push(['L' + n + ' duplicate definition', 'L' + n + ' 重复定义'])
        else defs.set(key, n)
        positions.push(n)
        let j = n
        while (j < linesIn.length && !linesIn[j].trim()) j++
        if (/^(?: {2,}|\t)\S/u.test(linesIn[j] ?? ''))
          problems.push(['L' + n + ' check continuation', 'L' + n + ' 请核对续行'])
      }
      for (const match of mask.matchAll(/\[\^([^\]\s]{1,100})\]/gu)) {
        if (escaped(mask, match.index)) continue
        const key = match[1].toLowerCase()
        const title = def && match.index === def[0].indexOf('[')
        if (!title && !usage.has(key)) usage.set(key, n)
        if (!spans.has(n)) spans.set(n, [])
        spans.get(n).push({ key, at: match.index, end: match.index + match[0].length })
      }
    }
    expect(defs.size || usage.size, 'No supported footnotes found.', '未找到支持的脚注。')
    for (const [key, n] of usage)
      if (!defs.has(key)) problems.push(['L' + n + ' missing definition', 'L' + n + ' 缺少定义'])
    if (problems.length)
      return limited(
        [
          'Preview blocked · ' + problems.length + ' checks',
          '暂不重排 · ' + problems.length + ' 项需核查',
        ],
        problems,
      )
    const keys = [...new Set([...usage.keys(), ...defs.keys()])],
      numbers = new Map(keys.map((k, i) => [k, i + 1]))
    for (const [n, hits] of spans) {
      let out = '',
        from = 0
      for (const { key, at, end } of hits) {
        out += linesIn[n - 1].slice(from, at) + '[^' + numbers.get(key) + ']'
        from = end
      }
      linesIn[n - 1] = out + linesIn[n - 1].slice(from)
    }
    const ordered = keys.map((k) => linesIn[defs.get(k) - 1])
    positions.forEach((n, i) => {
      linesIn[n - 1] = ordered[i]
    })
    const unused = keys.length - usage.size
    return withData(
      [keys.length + ' definitions · unused ' + unused, keys.length + ' 条定义 · 未引用 ' + unused],
      [
        [
          'Unused definitions follow cited ones. Check before replacing your original.',
          '未引用的定义保留在已引用项之后。替换前请核对。',
        ],
      ],
      linesIn.map((s, i) => s + (breaks[i] ?? '')).join(''),
    )
  }
}

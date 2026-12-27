import { expect, parts, withData } from './limits.js'
const key = (s) => s.normalize('NFC').toUpperCase()
function initial(s) {
  let name =
    s
      .normalize('NFC')
      .replace(/[<>:"|?*]/gu, '_')
      .replace(/[. ]+$/u, '') || '_'
  if (
    /^(?:con|aux|nul|prn|clock\$|conin\$|conout\$|lpt[1-9¹²³]|com[1-9¹²³]) *(?:\.|$)/iu.test(name)
  )
    name = '_' + name
  return name
}
export function create() {
  return async ({ files, arg }) => {
    const text = await files.text(parts(arg, 1)[0], 256 * 1024)
    const lines = text.split(/\r?\n/u).filter((x) => x.trim())
    expect(
      lines.length && lines.length <= 200,
      'Provide 1–200 source paths.',
      '请提供 1 至 200 行源路径。',
    )
    const items = lines.map((path) => {
      const raw = path.split(/[\\/]/u).at(-1)
      expect(
        raw &&
          raw !== '.' &&
          raw !== '..' &&
          raw.length <= 245 &&
          !/[\p{Cc}\u202a-\u202e\u2066-\u2069]/u.test(path),
        'Provide file paths without control characters or trailing separators.',
        '请提供不含控制字符且末尾不带分隔符的文件路径。',
      )
      return { path, raw, name: initial(raw) }
    })
    const reserved = new Set(items.map((x) => key(x.name))),
      assigned = new Set(),
      out = []
    let changed = 0,
      clashes = 0
    // First reserve names present later in the input, including numbered variants.
    for (const { path, raw, name } of items) {
      let next = name
      if (assigned.has(key(name))) {
        clashes++
        const dot = name.lastIndexOf('.'),
          split = dot > 0 ? dot : name.length
        let n = 2
        do {
          next = name.slice(0, split) + ' (' + n++ + ')' + name.slice(split)
        } while (reserved.has(key(next)) || assigned.has(key(next)))
      }
      assigned.add(key(next))
      if (raw !== next) changed++
      out.push(path + '\t' + next)
    }
    return withData(
      [
        items.length + ' files · ' + clashes + ' conflicts · ' + changed + ' renames',
        items.length + ' 个文件 · ' + clashes + ' 处冲突 · ' + changed + ' 个改名',
      ],
      [
        [
          'Source path → proposed name. Plain text only, do not execute or import as formulas.',
          '源路径 → 建议名称。仅供纯文本查看，勿执行或作为公式导入。',
        ],
      ],
      out.join('\n'),
    )
  }
}

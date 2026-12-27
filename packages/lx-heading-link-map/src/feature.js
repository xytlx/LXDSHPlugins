import { clean, expect, MiB, parts, smaller, withData } from './limits.js'
import { lines, heading, links } from './markup.js'
function slug(s) {
  return s
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\p{M}_ -]/gu, '')
    .replaceAll(' ', '-')
}
export function create() {
  return async ({ files, arg }) => {
    const titles = [],
      targets = [],
      ids = new Set(),
      serial = new Map()
    let collisions = 0
    for (const { n, raw, mask } of lines(await files.text(parts(arg, 1)[0], MiB))) {
      for (const link of links(mask)) if (link.startsWith('#')) targets.push({ n, link })
      const title = heading(raw)
      if (!title) continue
      const text = title.text
        .replace(/!?\[([^\]]{1,300})\]\([^)]{1,500}\)/gu, '$1')
        .replaceAll('\x60', '')
      const base = slug(text)
      if (!base) continue
      if (text.length > 512 || titles.length > 1000) smaller()
      let id = base,
        counter = serial.get(base) ?? 0
      while (ids.has(id)) id = base + '-' + ++counter
      serial.set(base, counter)
      if (id !== base) collisions++
      ids.add(id)
      titles.push({ id, level: title.level, text: text.replace(/[\\[\]]/gu, '\\$&') })
    }
    expect(
      titles.length,
      'No linkable ATX headings. Use # headings with text.',
      '未找到可链接的井号标题，请添加标题文字。',
    )
    const problems = []
    for (const { n, link } of targets) {
      let key = link.slice(1)
      try {
        key = decodeURIComponent(key)
      } catch {
        /* retained as broken */
      }
      if (ids.has(key)) continue
      const guess = slug(key)
      const label = 'L' + n + ' · ' + clean(link) + (ids.has(guess) ? ' → #' + clean(guess) : '')
      problems.push([label, label])
    }
    const depth = []
    const outline = titles
      .map(({ id, text, level }) => {
        while (depth.length && depth.at(-1) >= level) depth.pop()
        depth.push(level)
        return '  '.repeat(depth.length - 1) + '- [' + text + '](#' + id + ')'
      })
      .join('\n')
    const rows = problems.slice(0, 25)
    if (problems.length > 25) rows.push(['First 25 links shown.', '显示前 25 个失效链接。'])
    return withData(
      [
        titles.length + ' headings · ' + collisions + ' repeated · ' + problems.length + ' broken',
        titles.length + ' 个标题 · 重名 ' + collisions + ' · 失效 ' + problems.length,
      ],
      rows,
      outline,
    )
  }
}

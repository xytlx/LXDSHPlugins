import { clean, expect, limited, MiB, parts } from './limits.js'
import { lines, heading, links } from './markup.js'
import { practice } from './practice.js'
function examine(text) {
  const raw = text.split(/\r\n?|\n/u)
  const flags = new Map([
    ['name', '(folder)'],
    ['disable-model-invocation', 'false'],
    ['user-invocable', 'true'],
  ])
  let end = 0
  if (raw[0]?.trim() === '---') {
    const seen = new Set()
    let i = 1
    for (; i < raw.length && raw[i].trim() !== '---'; i++) {
      const m = /^([a-z][a-z-]*):\s*(.*)$/u.exec(raw[i])
      if (!m || !flags.has(m[1])) continue
      const key = m[1],
        value = m[2]
          .replace(/\s+#.*$/u, '')
          .trim()
          .replace(/^(["'])(.*)\1$/u, '$2')
      expect(
        !seen.has(key) &&
          (key === 'name'
            ? /^[a-z0-9]+(?:-[a-z0-9]+)*$/u.test(value)
            : /^(true|false)$/u.test(value)),
        'Use one simple name and unambiguous boolean controls.',
        '请使用单一名称和明确的布尔值。',
      )
      flags.set(key, value)
      seen.add(key)
    }
    expect(i < raw.length, 'Close the metadata header with ---.', '请用 --- 闭合元数据头。')
    end = i + 1
  }
  const sections = new Set(),
    resources = new Set()
  for (const { mask } of lines(raw.slice(end).join('\n'))) {
    const h = heading(mask)
    if (h) sections.add(h.text)
    for (const name of links(mask))
      if (!/^(?:[a-z][\w+.-]*:|[#/\\])/iu.test(name)) resources.add(name)
  }
  return { flags, sections, resources }
}
export const create = practice(
  [
    [
      'List the old and new skill names and who can invoke each. Flag any newly exposed route first.',
      '逐项列出旧名、新名和可调用者，优先核查新增开放的入口。',
    ],
    [
      'Map each removed heading or resource to its replacement. Record unresolved mappings without opening links.',
      '为消失的章节与资源逐项标注替代位置，不打开链接，未能对应的单列。',
    ],
    [
      'Return a migration checklist with local discovery, invocation and rollback checks. Require evidence before marking a check complete.',
      '输出包含本地发现、调用、回退的迁移清单，有证据才可标记完成。',
    ],
  ],
  () =>
    async ({ files, arg }) => {
      const [a, b] = parts(arg, 2),
        old = examine(await files.text(a, MiB)),
        next = examine(await files.text(b, MiB)),
        rows = []
      for (const [key, v] of old.flags)
        if (v !== next.flags.get(key)) {
          const text = key + ' · ' + clean(v) + ' → ' + clean(next.flags.get(key))
          rows.push(['Control · ' + text, '控制项 · ' + text])
        }
      for (const [k, en, zh] of [
        ['sections', 'section', '章节'],
        ['resources', 'resource', '资源'],
      ]) {
        for (const item of old[k])
          if (!next[k].has(item))
            rows.push(['Removed ' + en + ' · ' + clean(item), '移除' + zh + ' · ' + clean(item)])
        for (const item of next[k])
          if (!old[k].has(item))
            rows.push(['Added ' + en + ' · ' + clean(item), '新增' + zh + ' · ' + clean(item)])
      }
      return limited([rows.length + ' structural changes', rows.length + ' 项结构变化'], rows)
    },
)

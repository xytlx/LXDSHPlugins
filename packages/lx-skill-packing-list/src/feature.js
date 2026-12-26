import { quantity, report, problem, resolveLink, clean, validateFile } from './kit.js'
export function create() {
  return async ({ files, arg, signal }) => {
    const path = validateFile(arg)
    if (!/(?:^|\/)SKILL\.md$/u.test(path))
      problem('Choose the SKILL.md entry of a skill.', '请指定技能入口 SKILL.md。')
    const s = (await files.text(path, 512 * 1024)).replace(/\r\n?/gu, '\n')
    const lines = s.split('\n'),
      end = lines.findIndex((x, i) => i > 0 && /^(?:---|\.\.\.)\s*$/u.test(x))
    const issues = []
    function add(en, zh) {
      issues.push([en, zh])
    }
    const parsed = new Map()
    const header = lines[0]?.trimEnd() === '---' && end > 0
    if (!header) add('Missing or unfinished front matter (---).', '缺少或未闭合的元数据区（---）。')
    else {
      for (let i = 1; i < end; i++) {
        const line = lines[i]
        if (!line.trim() || line.startsWith('#') || /^ /u.test(line)) continue
        const match = /^([\w-]+):(?:\s+(.+))?$/u.exec(line.trimEnd())
        if (!match) {
          add('Line ' + (i + 1) + ' · Check field syntax.', '第 ' + (i + 1) + ' 行 · 请检查字段格式。')
          continue
        }
        const key = match[1]
        let value = (match[2] || '').trim()
        if (parsed.has(key)) add('Duplicate field · ' + clean(key), '重复字段 · ' + clean(key))
        if (/^[>|][+-]?$/u.test(value)) {
          const block = []
          while (i + 1 < end && (/^ /u.test(lines[i + 1]) || !lines[i + 1])) block.push(lines[++i])
          value = block.join(' ').trim()
        } else if (/^["']/u.test(value)) {
          if (value.at(-1) !== value[0] || value.length < 2)
            add('Check quotes · ' + key, '请检查引号 · ' + key)
          else value = value.slice(1, -1)
        } else {
          if (/:\s/u.test(value))
            add(
              'Quote a value containing a colon and space · ' + key,
              '含冒号和空格的值请加引号 · ' + key,
            )
          value = value.replace(/(?:^|\s)#.*$/u, '').trim()
        }
        parsed.set(key, value)
      }
      for (const k of ['name', 'description'])
        if (!parsed.get(k)) add('Missing field · ' + k, '缺失字段 · ' + k)
      const id = parsed.get('name')
      if (id && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/u.test(id))
        add(
          'Use lowercase letters, digits and hyphens in the skill name.',
          '建议名称仅用小写英文字母、数字和短横线。',
        )
      if (id && path.includes('/') && path.split('/').at(-2) !== id)
        add('Name and folder do not match.', '技能名称和文件夹名不一致。')
    }
    const refs = new Set(),
      body = lines.slice(header ? end + 1 : 0).join('\n')
    const patterns = [
      /\]\(\s*<?([^)\n>]+)>?\)/gu,
      /(?:^|[\s\x60"'(])((?:scripts|assets|references)\/[A-Za-z0-9_\-./\u3400-\u9fff]+\.[a-zA-Z0-9]{1,12})(?=[\s\x60"'),;，。]|$)/gu,
    ]
    for (const pat of patterns) {
      for (const m of body.matchAll(pat)) {
        const item = m[1].trim().split(/[?#]/u)[0]
        if (!item || /^(?:https?:|mailto:)/iu.test(item)) continue
        refs.add(item)
        if (refs.size > 80)
          problem(
            'More than 80 references. Audit smaller skills separately.',
            '引用超过 80 项，请分开核对。',
          )
      }
    }
    for (const ref of refs) {
      signal.throwIfAborted()
      let name
      try {
        name = resolveLink(path, ref, true)
      } catch {
        add('Unsafe or outside the skill · ' + clean(ref), '路径无效或超出技能目录 · ' + clean(ref))
        continue
      }
      try {
        const meta = await files.info(name)
        if (!meta.size) add('Empty resource · ' + clean(ref), '空文件 · ' + clean(ref))
      } catch {
        signal.throwIfAborted()
        add('Missing or unreadable · ' + clean(ref), '缺失或不可读 · ' + clean(ref))
      }
    }
    return report(
      [
        quantity(issues.length, 'issue') + ' · ' + quantity(refs.size, 'reference'),
        issues.length + ' 个问题 · ' + refs.size + ' 项引用',
      ],
      issues.length > 20 ? [...issues.slice(0, 20), ['First 20 shown.', '仅展示前 20 项。']] : issues,
    )
  }
}

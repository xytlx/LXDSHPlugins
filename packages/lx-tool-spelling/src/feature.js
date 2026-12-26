import { distance } from './spelling.js'
import { report, problem } from './kit.js'
const valid = (s) => typeof s === 'string' && /^[\p{L}\p{N}_.-]{1,128}$/u.test(s)
const normalize = (s) => s.toLowerCase().replace(/[._-]+/gu, '_')
export function create({ ctx }) {
  return async ({ arg, agent }) => {
    if (!valid(arg)) problem('Enter one tool name without arguments.', '请只填一个工具名，不带参数。')
    const values = ctx.tools?.getAll(agent)
    if (!Array.isArray(values) || values.length > 5000)
      problem('Tool catalog unavailable or over 5,000 entries.', '工具目录不可用或超过 5,000 项。')
    const names = [...new Set(values.map((x) => x.name).filter(valid))]
    if (names.includes(arg))
      return report(['Exact match · visible tool', '精确命中 · 可见工具'], [[arg, arg]])
    const word = normalize(arg),
      limit = Math.max(1, Math.min(4, Math.floor(word.length / 3)))
    const suggestions = names
      .map((name) => ({ name, edits: distance(word, normalize(name), limit) }))
      .filter((x) => x.edits <= limit)
    suggestions.sort((a, b) => a.edits - b.edits || a.name.localeCompare(b.name, 'en'))
    const rows = suggestions
      .slice(0, 6)
      .map(({ name, edits }) => [name + ' · distance ' + edits, name + ' · 距离 ' + edits])
    rows.push([
      'Case and separators are folded. No tool was called.',
      '已统一大小写和分隔符，未调用工具。',
    ])
    if (names.includes('run_code'))
      rows.push([
        'Only direct entries are checked. Additional SDK names may be available.',
        '仅核对直接入口。SDK 还可能提供其他名称。',
      ])
    return report(
      suggestions.length
        ? [
            'Closest spellings · ' + Math.min(6, suggestions.length),
            '相近拼写 · ' + Math.min(6, suggestions.length),
          ]
        : ['No close spelling among visible tools.', '可见工具中没有相近名称。'],
      rows,
    )
  }
}

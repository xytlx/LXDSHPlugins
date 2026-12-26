import { catalog } from './skill-catalog.js'
import { report, problem } from './kit.js'
export function create({ ctx }) {
  return async ({ arg, agent, signal }) => {
    if (typeof arg !== 'string' || !arg.trim() || arg.length > 4096)
      problem('Enter one line of draft text.', '请填入一行待检查的文字。')
    const list = await catalog(ctx, agent, signal)
    const names = new Map(list.map((v) => [v.name, v.invocation?.userInvocable === true]))
    let matches = 0
    const rows = [],
      seen = new Set()
    for (const token of arg.matchAll(/\S+/gu)) {
      const raw = token[0],
        name = raw.slice(1)
      if (!raw.startsWith('/') || !/^[a-z0-9]+(-[a-z0-9]+)*$/u.test(name) || name.length > 128)
        continue
      const offset = token.index,
        leading = !arg.slice(0, offset).trim()
      const prefix = 'L1:C' + (Array.from(arg.slice(0, offset)).length + 1) + ' · '
      if (!names.has(name)) {
        rows.push([prefix + 'unknown skill', prefix + '未见此技能'])
        continue
      }
      if (!names.get(name)) {
        rows.push([prefix + raw + ' · not user-invocable', prefix + raw + ' · 用户不可调用'])
        continue
      }
      const tag = prefix + raw + ' · '
      rows.push([
        tag + (leading ? 'leading' : 'embedded') + (seen.has(name) ? ' · repeated' : ''),
        tag + (leading ? '行首指令' : '内嵌，核对是否误触') + (seen.has(name) ? ' · 重复' : ''),
      ])
      seen.add(name)
      matches++
    }
    rows.unshift([
      'Distinct visible skills ' + seen.size + ' · slash words require whitespace boundaries.',
      '涉及 ' + seen.size + ' 个可见技能 · 斜杠词以空白或首尾为界。',
    ])
    if (rows.length > 19)
      rows.splice(19, rows.length - 19, ['More positions omitted.', '其余位置已省略。'])
    return report(
      [
        matches + ' possible triggers · ' + list.length + ' skills',
        matches + ' 处可能触发 · ' + list.length + ' 个技能',
      ],
      rows,
    )
  }
}

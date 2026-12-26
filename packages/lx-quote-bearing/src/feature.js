import { history, message, textBudget } from './history.js'
import { report, problem } from './kit.js'
function locate(s, raw, needle, emit) {
  // Whitespace is folded for comparison only. Map hits back to the original
  // line and Unicode scalar column, treating a CRLF as one line break.
  const simple = s.replace(/\s+/gu, ' ')
  let cursor = 0,
    offset = 0,
    line = 1,
    column = 1,
    found = 0
  for (
    let start = simple.indexOf(needle);
    start !== -1;
    start = simple.indexOf(needle, start + needle.length)
  ) {
    found++
    if (found > 20) continue
    while (offset < start) {
      const c = String.fromCodePoint(s.codePointAt(cursor))
      if (!/\s/u.test(c) || !cursor || !/\s/u.test(s[cursor - 1])) offset += c.length
      if (c === '\n' || c === '\r') {
        if (c !== '\n' || s[cursor - 1] !== '\r') line++
        column = 1
      } else column++
      cursor += c.length
    }
    while (cursor && /\s/u.test(s[cursor - 1]) && /\s/u.test(s[cursor] || '')) {
      const c = s[cursor++]
      if (c === '\n' || c === '\r') {
        if (c !== '\n' || s[cursor - 2] !== '\r') line++
        column = 1
      } else column++
    }
    emit(line, column, s.startsWith(raw, cursor))
  }
  return found
}
export const create = history((events, arg) => {
  const raw = arg.trim(),
    needle = raw.replace(/\s+/gu, ' ')
  if (!needle || needle.length > 256 || !needle.isWellFormed())
    problem('Enter a phrase of 1–256 characters.', '请输入 1 至 256 个字符的短语。')
  const text = textBudget(),
    rows = []
  let count = 0
  for (const e of events.toReversed()) {
    const m = message(e)
    if (!m) continue
    for (const [i, s] of text(m.content).entries()) {
      count += locate(s, raw, needle, (line, col, exact) => {
        if (rows.length >= 16) return
        const code = ' · T' + (e.turn ?? '?') + ' · @' + e.seq + ' · L' + line + ':C' + col
        const user = e.type === 'user/message'
        rows.push([
          (user ? 'User' : 'Assistant') +
            code +
            (exact ? ' · exact' : ' · whitespace') +
            ' · text ' +
            (i + 1),
          (user ? '用户' : '助手') +
            code +
            (exact ? ' · 逐字' : ' · 空白有差异') +
            ' · 正文块 ' +
            (i + 1),
        ])
      })
    }
  }
  if (count > rows.length)
    rows.push(['Showing 16 locations, newest messages first.', '按消息从新到旧列出 16 处。'])
  rows.push([
    'Case sensitive. L and C start at 1 within a text block.',
    '区分大小写。正文块中的行 L、列 C 从 1 起算。',
  ])
  return report([count + (count === 1 ? ' match' : ' matches'), count + ' 处命中'], rows)
})

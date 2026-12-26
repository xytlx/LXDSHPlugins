import { report, validateFile, problem } from './kit.js'

// Restrict the grammar to patterns we can explain. In particular, do not
// convert untrusted project patterns into regular expressions.
function glob(source, subject, meter) {
  if (!source || source.length > 512 || /[\[\]\\!"#]/u.test(source)) return null
  let alternatives = [source]
  for (let i = 0; i < 5; i++) {
    if (!alternatives.some((s) => s.includes('{'))) break
    const expanded = []
    for (const s of alternatives) {
      const m = /\{([^{}]+)\}/u.exec(s)
      if (!m) {
        expanded.push(s)
        continue
      }
      const choices = m[1].split(',')
      if (choices.length < 2 || choices.some((v) => !v) || choices.length + expanded.length > 32)
        return null
      for (const c of choices) expanded.push(s.slice(0, m.index) + c + s.slice(m.index + m[0].length))
    }
    alternatives = expanded
  }
  let any = false
  for (let pattern of alternatives) {
    if (/[{}]/u.test(pattern) || pattern.includes('***')) return null
    const letters = Array.from(pattern.includes('/') ? subject : subject.split('/').at(-1))
    pattern = pattern.replace(/^\//u, '')
    if (!pattern || pattern.endsWith('/')) return null
    const tokens = Array.from(pattern)
    meter.left -= (letters.length + 1) * (tokens.length + 1)
    if (meter.left < 0) return null
    let row = new Uint8Array(letters.length + 1)
    row[0] = 1
    for (let i = 0; i < tokens.length; i++) {
      const token = tokens[i],
        next = new Uint8Array(row.length)
      if (token === '*') {
        const deep = tokens[i + 1] === '*'
        if (deep) i++
        if (deep && tokens[i + 1] === '/' && (i === 1 || tokens[i - 2] === '/')) {
          i++
          let seen = false
          next[0] = row[0]
          for (let j = 0; j < letters.length; j++) {
            seen = seen || row[j] === 1
            next[j + 1] = row[j + 1] || (seen && letters[j] === '/') ? 1 : 0
          }
        } else {
          next[0] = row[0]
          for (let j = 0; j < letters.length; j++)
            next[j + 1] = row[j + 1] || (next[j] && (deep || letters[j] !== '/')) ? 1 : 0
        }
      } else {
        for (let j = 0; j < letters.length; j++)
          next[j + 1] = row[j] && (token === '?' ? letters[j] !== '/' : token === letters[j]) ? 1 : 0
      }
      row = next
    }
    any ||= Boolean(row.at(-1))
  }
  return any
}
async function rules(files, file, editor, subject, signal) {
  let source
  try {
    source = await files.text(file, 128 * 1024)
  } catch {
    signal.throwIfAborted()
    return { unsure: true }
  }
  const budget = { left: 2500000 }
  let applies = false,
    unsure = false,
    mode = '',
    line = 0,
    binary = false
  const lines = source.split(/\r\n?|\n/u)
  if (lines.length > 4096)
    problem('Use smaller rule files (up to 4,096 lines).', '请将规则文件缩减至 4,096 行以内。')
  for (const [i, raw] of lines.entries()) {
    const s = raw.trim()
    if (!s || s.startsWith('#') || (editor && s.startsWith(';'))) continue
    if (editor) {
      if (s.startsWith('[')) {
        applies = s.endsWith(']') ? glob(s.slice(1, -1), subject, budget) : null
        continue
      }
      if (applies === false || !/^end_of_line\b/iu.test(s)) continue
      if (applies === null) {
        unsure = true
        continue
      }
      const value = /^end_of_line\s*=\s*(lf|cr|crlf|unset)$/iu.exec(s)?.[1].toUpperCase()
      if (!value) unsure = true
      mode = value === 'UNSET' ? '' : value
      line = i + 1
    } else {
      const [pattern, ...attrs] = s.split(/\s+/u)
      if (!attrs.length || pattern.includes('{') || pattern.startsWith('[attr]')) {
        unsure = true
        continue
      }
      const active = glob(pattern, subject, budget)
      if (active === null) unsure = true
      if (!active) continue
      for (const item of attrs) {
        if (['binary', '-text'].includes(item)) {
          binary = true
          line = i + 1
        }
        if (['text', 'text=auto', '!text'].includes(item)) binary = false
        if (['-eol', '!eol'].includes(item)) {
          mode = ''
          line = i + 1
        }
        if (/^eol=/u.test(item)) {
          mode = item.slice(4).toUpperCase()
          if (!['eol=lf', 'eol=crlf'].includes(item)) unsure = true
          line = i + 1
        } else if (/^(?:eol|[-!]?crlf|text=(?!auto$))/u.test(item)) unsure = true
      }
    }
  }
  return { unsure, mode, line, binary }
}
export function create() {
  return async ({ files, arg, signal }) => {
    const file = validateFile(arg)
    const source = await files.text(file, 4 * 1024 * 1024)
    const a = await rules(files, '.editorconfig', true, file, signal),
      b = await rules(files, '.gitattributes', false, file, signal)
    const counts = { LF: 0, CR: 0, CRLF: 0 }
    for (let i = 0; i < source.length; i++) {
      if (source[i] === '\r') {
        if (source[i + 1] === '\n') {
          counts.CRLF++
          i++
        } else counts.CR++
      } else if (source[i] === '\n') counts.LF++
    }
    const present = Object.keys(counts).filter((k) => counts[k])
    const manual = a.unsure || b.unsure || !a.mode || !b.mode || b.binary
    const head = manual
      ? ['Manual review · no definitive rule pair', '需人工复核 · 规则不完整或不确定']
      : a.mode !== b.mode
        ? ['Rule conflict', '规则冲突']
        : ['Rules agree', '两项规则一致']
    function fmt(title, r) {
      const suffix = r.line ? ' · L' + r.line : ''
      const label = title + ' · '
      const v = r.binary
        ? ['Non-text', '非文本']
        : r.unsure
          ? ['Uncertain', '不确定']
          : r.mode
            ? [r.mode, r.mode]
            : ['Not set', '未指定']
      return v.map((s) => label + s + suffix)
    }
    const rows = [fmt('EditorConfig', a), fmt('Git', b)]
    const totals = 'LF ' + counts.LF + ' · CRLF ' + counts.CRLF + ' · CR ' + counts.CR
    rows.push([totals, totals])
    if (!present.length) rows.push(['No line endings to compare.', '未检测到换行。'])
    if (present.length > 1) rows.push(['Mixed line endings', '混合换行'])
    if (!manual && present.length) {
      const fail = [
        ['EditorConfig', a],
        ['Git', b],
      ]
        .filter(([, r]) => present.some((x) => x !== r.mode))
        .map(([title]) => title)
      rows.push(
        fail.length
          ? ['File differs from ' + fail.join(' / '), '实测不符合 ' + fail.join(' / ')]
          : ['File follows both rules.', '实测符合两项规则。'],
      )
    }
    rows.push([
      'Project root only. Check nested rules separately.',
      '仅查项目根目录，请另查嵌套规则。',
    ])
    return report(head, rows)
  }
}

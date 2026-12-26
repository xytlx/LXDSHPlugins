import { quantity, report, problem } from './kit.js'

function delimiter(src, tsv) {
  const votes = new Map((tsv ? ['\t', ',', ';'] : [',', '\t', ';']).map((v) => [v, 0]))
  let quoted = false
  for (let i = 0; i < src.length; i++) {
    const token = src[i]
    if (token === '"') {
      if (quoted && src[i + 1] === '"') {
        i++
        continue
      }
      quoted = !quoted
    } else if (!quoted) {
      if (token === '\n' || token === '\r') break
      if (votes.has(token)) votes.set(token, votes.get(token) + 1)
    }
  }
  return [...votes].sort((a, b) => b[1] - a[1])[0][0]
}
export function create() {
  return async ({ arg, files }) => {
    const s = await files.text(arg, 2097152)
    if (!s.trim()) problem('Add a header row. This table is empty.', '表格为空，请提供含表头的文件。')
    const sep = delimiter(s, /\.tsv$/iu.test(arg))
    const mode = sep === '\t' ? 'TSV' : sep === ',' ? 'CSV' : 'CSV (;)'
    let line = 1,
      start = 1,
      col = 0,
      rows = 0,
      width = 0,
      blank = 0,
      empty = 0,
      formula = 0,
      issues = 0
    let field = '',
      quoted = false,
      endQuote = false,
      emptyLine = true,
      started = false,
      quoteLine = 0
    const headers = new Map(),
      details = []
    function note(en, zh) {
      issues++
      if (details.length < 12) details.push([en, zh])
    }
    function next() {
      if (++col > 4096) problem('Too many columns. Limit 4096.', '列数超过 4096。')
      const value = field.trim()
      if (!width) {
        const id = value.toLowerCase()
        if (!id) note('Empty header · column ' + col, '空表头 · 第 ' + col + ' 列')
        else if (headers.has(id))
          note(
            'Duplicate header · columns ' + headers.get(id) + ' and ' + col,
            '表头重复 · 第 ' + headers.get(id) + '、' + col + ' 列',
          )
        else headers.set(id, col)
      } else if (!value) empty++
      if (/^[=+@-]/u.test(value) && !/^[-+]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/u.test(value)) {
        formula++
        note(
          'Possible formula · line ' + start + ', column ' + col,
          '疑似公式 · 第 ' + start + ' 行第 ' + col + ' 列',
        )
      }
      endQuote = false
      field = ''
    }
    function record() {
      if (emptyLine) {
        if (!width) problem('The first row must contain column names.', '第一行须包含表头。')
        blank++
        note('Blank line ' + start, '第 ' + start + ' 行为空')
      } else {
        next()
        if (!width) width = col
        else {
          if (++rows > 100000)
            problem('Split this file into at most 100,000 records.', '请拆分为每份最多 10 万条记录。')
          if (col !== width)
            note(
              'Line ' + start + ' · ' + quantity(col, 'field') + ', expected ' + width,
              '第 ' + start + ' 行 · ' + col + ' 个字段，应为 ' + width + ' 个',
            )
        }
      }
      col = 0
      emptyLine = true
      started = false
      start = line + 1
    }
    for (let i = 0; i < s.length; i++) {
      const ch = s[i]
      const nl = ch === '\r' || ch === '\n'
      if (ch === '\r' && s[i + 1] === '\n') i++
      if (quoted) {
        if (ch === '"') {
          if (s[i + 1] === '"') {
            field += '"'
            i++
          } else {
            quoted = false
            endQuote = true
          }
        } else {
          if (nl) line++
          field += nl ? '\n' : ch
        }
        continue
      }
      if (nl) {
        record()
        line++
        continue
      }
      started = true
      emptyLine = false
      if (ch === sep) {
        next()
        continue
      }
      if (endQuote) {
        note(
          'Unexpected character after quote · line ' + line,
          '引号后存在多余字符 · 第 ' + line + ' 行',
        )
        endQuote = false
      }
      if (ch === '"') {
        if (!field) {
          quoted = true
          quoteLine = line
          continue
        }
        note('Unexpected quote · line ' + line, '字段内引号位置异常 · 第 ' + line + ' 行')
      }
      field += ch
    }
    if (quoted) note('Unclosed quote · line ' + quoteLine, '引号未闭合 · 第 ' + quoteLine + ' 行')
    else if (started) record()
    if (details.length < issues) details.push(['Showing first 12 issues.', '仅显示前 12 项异常。'])
    return report(
      [
        mode +
          ' · ' +
          quantity(width, 'column') +
          ' · ' +
          quantity(rows, 'record') +
          ' · ' +
          quantity(issues, 'issue'),
        mode + ' · ' + width + ' 列 · ' + rows + ' 条记录 · ' + issues + ' 处异常',
      ],
      [
        [
          quantity(blank, 'blank row') +
            ' · ' +
            quantity(empty, 'empty cell') +
            ' · ' +
            quantity(formula, 'formula-like cell'),
          blank + ' 个空白行 · ' + empty + ' 个空单元格 · ' + formula + ' 个疑似公式',
        ],
        ...details,
      ],
    )
  }
}

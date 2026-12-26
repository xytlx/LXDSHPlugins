import { report } from './kit.js'
import { markdown, escaped } from './md-lines.js'

export function create() {
  return async ({ files, arg }) => {
    const source = await files.text(arg)
    const rows = []
    let count = 0,
      block = null
    const add = (n, en, zh) => {
      count++
      if (rows.length < 28) rows.push(['L' + n + ' · ' + en, 'L' + n + ' · ' + zh])
    }
    for (const { n, text, opening } of markdown(source)) {
      if (opening) {
        if (block)
          add(
            n,
            'Code fence inside display math. Check the closing delimiter.',
            '公式块内出现代码围栏，请检查结束符。',
          )
        continue
      }
      if (block && !text.trim() && !block.blank) {
        add(
          block.n,
          'Display math crosses a blank line at L' + n + '. Check where it should end.',
          '公式跨越空行 L' + n + '，请核实结束位置。',
        )
        block.blank = true
      }
      let inline = '',
        money = false
      for (const m of text.matchAll(/\${1,2}|\\[()[\]]/gu)) {
        if (escaped(text, m.index)) continue
        const token = m[0],
          next = text[m.index + token.length]
        if (block) {
          if (token === block.close) block = null
          continue
        }
        if (token === '$$' || token === '\\[') {
          block = { n, close: token === '$$' ? '$$' : '\\]' }
          continue
        }
        if (token === '\\]') {
          add(n, 'Display closer without an opening delimiter.', '缺少起始符的公式块结束标记。')
          continue
        }
        if (token === '\\(') {
          if (inline)
            add(n, 'Nested inline delimiters. Check the first span.', '行内标记嵌套，请核对前一段。')
          inline = '\\)'
          continue
        }
        if (token === '\\)') {
          if (inline === '\\)') inline = ''
          else add(n, 'Inline closer without an opening delimiter.', '缺少起始符的行内结束标记。')
          continue
        }
        if (inline === '$') {
          inline = ''
          continue
        }
        if (!inline && /[0-9]/u.test(next || '')) {
          const later = text.indexOf('$', m.index + 1)
          const simple = later >= 0 && !/\s/u.test(text.slice(m.index + 1, later))
          if (!simple) {
            if (!money)
              add(
                n,
                'Currency or math? Escape literal dollar signs with a backslash.',
                '可能为货币符号。金额前的美元符号可用反斜杠转义。',
              )
            money = true
            continue
          }
        }
        if (!inline) inline = '$'
      }
      if (inline)
        add(
          n,
          'Unclosed inline math. Add ' + inline + ' or escape the opening symbol.',
          '行内公式未闭合。补 ' + inline + ' 或转义起始符。',
        )
    }
    if (block)
      add(
        block.n,
        'Unclosed display math. Check for a missing ' + block.close + '.',
        '公式块未闭合，请检查是否漏写 ' + block.close + '。',
      )
    rows.sort((a, b) => parseInt(a[0].slice(1), 10) - parseInt(b[0].slice(1), 10))
    if (count > rows.length) rows.push(['Up to 28 warnings shown.', '最多显示 28 项提示。'])
    return report([count + ' warnings · math delimiters', count + ' 项提示 · 公式边界'], rows)
  }
}

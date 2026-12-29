export async function solve(d, h) {
  const { row, need, list, text, tr, file, size, ok, path } = h
  text(d)
  let fence = '',
    inline = 0
  const changes = []
  const output = d
    .split('\n')
    .map((line, i) => {
      const mark = /^ {0,3}(\x60{3,}|~{3,})(.*)/.exec(line)
      if (fence) {
        if (mark && mark[1][0] === fence[0] && mark[1].length >= fence.length && !mark[2].trim())
          fence = ''
        return line
      }
      if (mark && !inline) {
        fence = mark[1]
        return line
      }
      if (/^(?: {4}|\t)/.test(line)) return line
      return line
        .split(/(\x60+)/)
        .map((part) => {
          if (part.startsWith('\x60')) {
            if (!inline || inline === part.length) inline = inline ? 0 : part.length
            return part
          }
          if (inline) return part
          return part.replace(
            /(^|[^\\])(\[[^\]\n]*\]\(\s*)(?:<\/([a-z]:\/[^<>\n]+)>|\/([a-z]:\/[^\s()<>]+))(?=\s*(?:\)|["']))/gi,
            (m, b, p, a, f) => {
              const revised = b + p + (a ? '<' + a + '>' : f)
              changes.push({ line: i + 1, was: m, now: revised })
              row('fixed', 'L' + (i + 1), a || f)
              return revised
            },
          )
        })
        .join('')
    })
    .join('\n')
  file('revised.md', output)
  file('undo.json', changes.reverse())
  if (changes.length) file('original.md', d)
}

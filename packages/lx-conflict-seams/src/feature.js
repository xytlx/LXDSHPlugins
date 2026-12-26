import { report, problem } from './kit.js'
function span(a, b, en, zh) {
  if (a > b) return [en + ' empty', zh + '为空']
  const s = ' L' + a + (b > a ? '–' + b : '')
  return [en + s, zh + s]
}
export function create() {
  return async ({ files, arg }) => {
    const input = await files.text(arg, 2 * 1024 * 1024)
    const lines = input.split(/\r\n|\n|\r/u)
    if (lines.length > 150000) problem('Inspect up to 150,000 lines.', '最多检查 150,000 行。')
    let x = null,
      complete = 0,
      malformed = 0
    const problems = [],
      good = []
    function bad(n, en, zh) {
      malformed++
      if (problems.length < 20) problems.push(['L' + n + ' · ' + en, 'L' + n + ' · ' + zh])
      if (x) x.invalid = true
    }
    for (let i = 0; i < lines.length; i++) {
      const match = /^(<{3,}|\|{3,}|={3,}|>{3,})(?:\s.*)?$/u.exec(lines[i])
      if (!match) continue
      const marker = match[1],
        n = i + 1,
        width = marker.length
      const kind = marker[0]
      if (kind === '<') {
        if (x) bad(x.start, 'unclosed before next block', '下一个块之前未闭合')
        x = { start: n, width }
        continue
      }
      if (!x) {
        if (kind === '>' && width >= 7) bad(n, 'closing marker without a start', '结束标记缺少开头')
        continue
      }
      if (width !== x.width) bad(n, 'marker width mismatch', '标记宽度不一致')
      if (kind === '|') {
        if (x.base || x.mid) bad(n, 'unexpected base', '基线标记位置异常')
        else x.base = n
      } else if (kind === '=') {
        if (x.mid) bad(n, 'duplicate divider', '分隔符重复')
        else x.mid = n
      } else {
        if (!x.mid) bad(n, 'missing divider', '缺分隔符')
        if (!x.invalid) {
          complete++
          const parts = [span(x.start + 1, (x.base || x.mid) - 1, 'ours', '本侧')]
          if (x.base) parts.push(span(x.base + 1, x.mid - 1, 'base', '基线'))
          parts.push(span(x.mid + 1, n - 1, 'theirs', '对侧'))
          if (good.length < 20)
            good.push(
              [0, 1].map((j) => 'L' + x.start + '–' + n + ' · ' + parts.map((s) => s[j]).join(' · ')),
            )
        }
        x = null
      }
    }
    if (x) bad(x.start, 'unclosed block', '未闭合的冲突块')
    if (!complete && !malformed) return report(['No conflict markers found.', '没有发现冲突标记。'])
    const rows = [...problems, ...good].slice(0, 20)
    if (malformed + complete > rows.length)
      rows.push(['Showing 20 findings, malformed first.', '先列异常，最多显示 20 条。'])
    return report(
      [
        complete + ' complete · ' + malformed + ' malformed markers',
        complete + ' 个完整块 · ' + malformed + ' 处标记异常',
      ],
      rows,
    )
  }
}

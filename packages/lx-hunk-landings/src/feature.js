import { segments, report, problem } from './kit.js'
import { parseDiff } from './diff.js'

// Linear-time matching on complete lines. Count all positions so that an
// expected position is not silently preferred over other valid matches.
function positions(lines, pattern, finalWithoutNewline, noNewline) {
  const pi = new Uint32Array(pattern.length)
  for (let i = 1, k = 0; i < pattern.length; i++) {
    while (k && pattern[i] !== pattern[k]) k = pi[k - 1]
    if (pattern[i] === pattern[k]) k++
    pi[i] = k
  }
  const first = []
  let total = 0
  for (let i = 0, k = 0; i < lines.length; i++) {
    while (k && lines[i] !== pattern[k]) k = pi[k - 1]
    if (lines[i] === pattern[k]) k++
    if (k === pattern.length) {
      const final = finalWithoutNewline && i === lines.length - 1
      if (final === !!noNewline) {
        total++
        if (first.length < 4) first.push(i + 2 - pattern.length)
      }
      k = pi[k - 1]
    }
  }
  return { total, first }
}
export function create() {
  return async ({ files, arg, signal }) => {
    const args = segments(arg, 2)
    if (args.length !== 2) problem('Enter patch | target file.', '请输入补丁 | 目标文件。')
    const parsed = parseDiff(await files.text(args[0], 1024 * 1024))
    const [file] = parsed.values()
    if (parsed.size !== 1 || file.unsupported || !file.hunks.length)
      problem('Use one text file per patch.', '请选择只涉及一个文本文件的补丁。')
    const raw = await files.text(args[1], 2 * 1024 * 1024)
    const lines = raw.split(/\r\n|\n/u)
    const noEnd = lines.at(-1) !== ''
    if (!noEnd) lines.pop()
    const rows = []
    const size = lines.length * file.hunks.length
    if (lines.length > 150000 || size > 8000000)
      problem('Reduce the number of target lines or hunks.', '请减少目标文件行数或补丁段数。')
    let original = 0
    for (const [i, h] of file.hunks.entries()) {
      signal.throwIfAborted()
      const tag = '#' + (i + 1) + ' · L' + h.from + ' · '
      if (!h.old.length) {
        rows.push([tag + 'no old lines to anchor', tag + '无旧行锚点'])
        continue
      }
      const { total, first } = positions(lines, h.old, noEnd, h.oldNoNewline)
      if (!total) {
        rows.push([tag + 'no match', tag + '未匹配'])
        continue
      }
      if (total > 1) {
        const v = total + ' · ' + first.map((n) => 'L' + n).join(', ') + (total > 4 ? ' …' : '')
        rows.push([tag + 'ambiguous · ' + v, tag + '多处匹配 · ' + v])
        continue
      }
      const delta = first[0] - h.from
      const place = ' · L' + first[0] + (delta ? ' · ' + (delta > 0 ? '+' : '') + delta : '')
      if (!delta) original++
      rows.push([
        tag + (delta ? 'shifted' : 'in place') + place,
        tag + (delta ? '偏移' : '原位') + place,
      ])
    }
    const detail =
      rows.length > 24
        ? rows.slice(0, 24).concat([['Showing the first 24 hunks.', '显示前 24 个片段。']])
        : rows
    return report(
      [
        original + ' in place · review ' + (rows.length - original),
        '原位 ' + original + ' · 需核对 ' + (rows.length - original),
      ],
      [
        [
          'Exact old lines in the original target. Each hunk is checked independently.',
          '按目标原文独立核对每一段旧行，未应用补丁。',
        ],
        ...detail,
      ],
    )
  }
}

import { gitName, readName, invalidName } from './git-names.js'
import { report, clean, problem } from './kit.js'
const conflicts = new Set(['DD', 'AU', 'UD', 'UA', 'DU', 'AA', 'UU'])
const labels = [
  ['Partial', '部分暂存'],
  ['Conflict', '冲突'],
  ['Untracked', '未跟踪'],
  ['Unstaged', '未暂存'],
  ['Staged', '已暂存'],
]
function paths(value, renamed) {
  if (!renamed) return clean(gitName(value), 180)
  let before, after
  if (value.startsWith('"')) {
    const [old, tail] = readName(value)
    if (!tail.startsWith(' -> ')) invalidName()
    before = old
    after = gitName(tail.slice(4))
  } else {
    const i = value.indexOf(' -> ')
    if (i < 1) invalidName()
    before = value.slice(0, i)
    after = gitName(value.slice(i + 4))
  }
  return clean(before, 80) + ' → ' + clean(after, 80)
}
export function create() {
  return async ({ files, arg }) => {
    const raw = await files.text(arg, 1024 * 1024)
    const lines = raw.split(/\r\n|\n/u)
    const counts = [0, 0, 0, 0, 0],
      rows = labels.map(() => [])
    let ignored = 0
    if (lines.length > 20001)
      problem('Use up to 20,000 status rows.', '请使用不超过 20,000 行的状态清单。')
    for (const line of lines) {
      if (!line || line.startsWith('## ')) continue
      const xy = line.slice(0, 2)
      if (
        line.length < 4 ||
        line[2] !== ' ' ||
        (!conflicts.has(xy) &&
          !['??', '!!'].includes(xy) &&
          (!/^[ MTADRC][ MTADRC]$/u.test(xy) || xy === '  '))
      )
        problem(
          'Use git status --porcelain=v1 without -z. Keep the leading spaces.',
          '请用 git status --porcelain=v1 的文本输出，保留行首空格，不加 -z。',
        )
      if (xy === '!!') {
        ignored++
        continue
      }
      const label = conflicts.has(xy)
        ? 1
        : xy === '??'
          ? 2
          : xy[0] === ' '
            ? 3
            : xy[1] === ' '
              ? 4
              : 0
      counts[label]++
      if (rows[label].length >= 20) continue
      const name = paths(line.slice(3), /[RC]/u.test(xy))
      rows[label].push(labels[label].map((s) => s + ' · ' + name + ' · ' + xy.replaceAll(' ', '·')))
    }
    const [p, c, u, n, s] = counts
    const head =
      p + c + u + n + s === 0
        ? ['Empty snapshot. Verify how the list was created.', '空快照，请确认清单来源。']
        : [
            p + ' partial · ' + c + ' conflicts · ' + u + ' untracked',
            '部分暂存 ' + p + ' · 冲突 ' + c + ' · 未跟踪 ' + u,
          ]
    const out = rows.flat().slice(0, 20)
    if (p + c + u + n + s > out.length)
      out.push(['Showing 20 paths in review order.', '按核对优先级显示 20 个路径。'])
    return report(head, [
      [
        'Unstaged ' + n + ' · staged ' + s + ' · ignored ' + ignored,
        '未暂存 ' + n + ' · 已暂存 ' + s + ' · 忽略 ' + ignored,
      ],
      ...out,
    ])
  }
}

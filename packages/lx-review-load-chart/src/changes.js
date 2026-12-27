import { expect, MiB, smaller } from './limits.js'
import { parseDiff } from './diff.js'
import { gitName } from './git-names.js'
// Treat additions as points BETWEEN original lines, deletions as half-open ranges of lines.
export function edits(file) {
  const out = []
  let priorOld = 0,
    priorNew = 0
  for (const h of file.hunks) {
    const newLength = h.body.filter((s) => s[0] !== '-').length
    let before = h.from - (h.old.length ? 1 : 0),
      after = h.to - (newLength ? 1 : 0)
    expect(
      before >= priorOld && after >= priorNew && before - priorOld === after - priorNew,
      'Inconsistent hunk positions. Use a complete patch from one base.',
      '差异块位置不一致，请使用同一基线的完整补丁。',
    )
    let run
    for (const line of h.body) {
      if (line.startsWith(' ')) {
        before++
        after++
        run = undefined
        continue
      }
      if (!run) {
        run = { before, after, removed: 0, added: 0 }
        out.push(run)
      }
      if (line.startsWith('-')) {
        run.removed++
        before++
      } else {
        run.added++
        after++
      }
    }
    priorOld = before
    priorNew = after
  }
  return out
}
export async function changes(files, path) {
  const text = await files.text(path, 2 * MiB)
  const items = [...parseDiff(text).values()]
  const sections = text.split(/^diff --git /mu).slice(1)
  expect(
    !sections.length || items.length === sections.length,
    'Do not mix plain and Git patch sections.',
    '请勿混合普通补丁和 Git 补丁格式。',
  )
  for (const [n, item] of items.entries()) {
    item.binary = !!item.unsupported
    if (!item.headers) {
      item.before = item.name
      item.after = item.name
    }
    const head = sections[n]?.split(/^(?:--- |@@ |Binary files |GIT binary patch)/mu, 1)[0] || ''
    for (const line of head.split(/\r?\n/u).slice(1)) {
      const m = /^(new file mode|deleted file mode|old mode|new mode) ([0-7]{6})$/u.exec(line)
      if (m) {
        if (m[1] === 'new file mode') {
          item.before = null
          item.newMode = m[2]
        }
        if (m[1] === 'deleted file mode') {
          item.after = null
          item.oldMode = m[2]
        }
        if (m[1] === 'old mode') item.oldMode = m[2]
        if (m[1] === 'new mode') item.newMode = m[2]
      }
      const index = /^index [a-fA-F\d]+\.\.[a-fA-F\d]+ ([0-7]{6})$/u.exec(line)
      if (index) item.mode = index[1]
      const move = /^(rename|copy) (from|to) (.+)$/u.exec(line)
      if (move) {
        item.move = move[1]
        item[move[2] === 'from' ? 'before' : 'after'] = gitName(move[3])
      }
    }
    if ((!item.before && !item.after) || item.before?.length > 2000 || item.after?.length > 2000)
      smaller()
    item.key = item.before ?? item.after
    item.name = item.after ?? item.before
    item.edits = edits(item)
    item.added = item.edits.reduce((n, e) => n + e.added, 0)
    item.removed = item.edits.reduce((n, e) => n + e.removed, 0)
  }
  return items
}

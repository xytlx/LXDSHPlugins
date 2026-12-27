import { problem } from './kit.js'
import { gitName, readName } from './git-names.js'

const fail = () =>
  problem(
    'Use a complete unified text patch with file headers and correct hunk lengths.',
    '请使用完整的统一差异文本，并检查文件头和每段行数。',
  )
const tooLarge = () =>
  problem(
    'The patch has too many files, lines or hunks. Use a smaller selection.',
    '补丁中的文件、行或片段过多，请缩小范围。',
  )
function pathOf(line, prefix) {
  const raw = line.slice(4).split('\t', 1)[0]
  if (raw === '/dev/null') return null
  const name = gitName(raw)
  return name.startsWith(prefix) ? name.slice(2) : name
}
function hint(s) {
  if (s.startsWith('"')) {
    const [name, rest] = readName(s)
    return (rest.trim() ? gitName(rest.trim()) : name).replace(/^b\//u, '')
  }
  const index = s.lastIndexOf(' b/')
  if (index < 0) return ''
  return s.slice(index + 3)
}
export function parseDiff(text) {
  const lines = text.split(/\r\n|\n/u)
  if (lines.length > 70000) tooLarge()
  const files = new Map()
  let i = 0,
    file,
    hunks = 0,
    skip = false
  function store() {
    if (!file) return
    if (!file.name || files.has(file.name)) fail()
    if (files.size >= 500) tooLarge()
    files.set(file.name, file)
  }
  while (i < lines.length) {
    const line = lines[i++]
    if (line.startsWith('diff --git ')) {
      store()
      file = { name: hint(line.slice(11)), hunks: [], unsupported: false }
      skip = false
      continue
    }
    if (skip) continue
    if (line.startsWith('--- ') && lines[i]?.startsWith('+++ ')) {
      if (file?.headers || file?.hunks.length) {
        store()
        file = null
      }
      const a = pathOf(line, 'a/'),
        b = pathOf(lines[i++], 'b/')
      if (!file) file = { hunks: [], unsupported: false }
      file.headers = true
      file.name = b || a
      file.before = a
      file.after = b
      continue
    }
    if (/^Binary files |^GIT binary patch/u.test(line)) {
      if (!file) fail()
      file.unsupported = true
      skip = true
      continue
    }
    if (!line.startsWith('@@')) {
      if (/^[ +\\-]/u.test(line) && file?.hunks.length && line !== '-- ') fail()
      continue
    }
    if (!file?.headers || file.unsupported) fail()
    if (++hunks > 500) tooLarge()
    const parts = /^@@ -(\d{1,9})(?:,(\d{1,9}))? \+(\d{1,9})(?:,(\d{1,9}))? @@(?: |$)/u.exec(line)
    if (!parts) fail()
    const [, a, an = '1', b, bn = '1'] = parts
    let old = Number(an),
      updated = Number(bn)
    if ((old && !Number(a)) || (updated && !Number(b)) || old + updated > 140000) fail()
    const h = { from: Number(a), to: Number(b), old: [], edits: [], body: [] }
    let last = ''
    while (old || updated) {
      if (i >= lines.length) fail()
      const row = lines[i++]
      if (row === '\\ No newline at end of file') {
        if (!last) fail()
        if (last !== '+' && old === 0) h.oldNoNewline = true
        h.edits.push(row)
        last = ''
        continue
      }
      last = row[0]
      if (![' ', '+', '-'].includes(last)) fail()
      if (last !== '-') updated--
      if (last !== '+') {
        old--
        h.old.push(row.slice(1))
      }
      if (updated < 0 || old < 0) fail()
      if (last !== ' ') h.edits.push(row)
      h.body.push(row)
    }
    if (lines[i] === '\\ No newline at end of file') {
      if (last !== '+') h.oldNoNewline = true
      h.edits.push(lines[i++])
    }
    if (!h.edits.length) fail()
    file.hunks.push(h)
  }
  store()
  if (!files.size) fail()
  return files
}

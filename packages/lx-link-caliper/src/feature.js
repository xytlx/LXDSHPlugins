import { quantity, report, problem, resolveLink, clean } from './kit.js'

function* links(markdown) {
  let fence = ''
  for (const [idx, original] of markdown.split(/\r\n?|\n/u).entries()) {
    const block = /^ {0,3}(\x60{3,}|~{3,})/u.exec(original)
    if (block) {
      if (!fence) fence = block[1]
      else if (fence[0] === block[1][0] && block[1].length >= fence.length) fence = ''
      continue
    }
    if (fence || /^(?:    |\t)/u.test(original)) continue
    let ticks = 0
    let from = 0
    for (let i = 0; i < original.length; i++) {
      if (original[i] === '\\') {
        i++
        continue
      }
      if (original[i] === '\x60') {
        let j = i + 1
        while (original[j] === '\x60') j++
        if (!ticks) ticks = j - i
        else if (ticks === j - i) ticks = 0
        i = j - 1
        continue
      }
      if (ticks) continue
      if (original[i] === '[') {
        from = i + 1
        continue
      }
      if (!from || original[i] !== ']' || original[i + 1] !== '(') continue
      from = 0
      let end = i + 2,
        level = 1
      for (; end < original.length; end++) {
        const c = original[end]
        if (c === '\\' && /[()\\]/u.test(original[end + 1] || '')) {
          end++
          continue
        }
        if (c === '(') level++
        if (c === ')' && --level === 0) break
      }
      const raw = original
        .slice(i + 2, end)
        .trim()
        .replace(/\s+"[^"]*"\s*$/u, '')
        .replace(/^<(.+)>$/u, '$1')
        .replace(/\\([()])/gu, '$1')
      yield { line: idx + 1, raw, invalid: level !== 0 }
      i = end
    }
  }
}
export function create() {
  return async ({ files, arg, signal }) => {
    const doc = await files.text(arg, 1024 * 1024)
    const rows = [],
      lookup = new Map(),
      lengths = new Map()
    let valid = 0,
      missing = 0,
      other = 0,
      skipped = 0,
      n = 0
    for (const { line, raw, invalid } of links(doc)) {
      signal.throwIfAborted()
      if (!invalid && /^(?:https?:|mailto:|tel:|data:|#)/iu.test(raw)) {
        skipped++
        continue
      }
      if (++n > 80)
        problem('More than 80 local links. Check a smaller section.', '本地链接超过 80 个，请分段检查。')
      const add = (en, zh) => {
        other++
        rows.push(['Line ' + line + ' · ' + en, '第 ' + line + ' 行 · ' + zh])
      }
      if (invalid || !raw) {
        add('Invalid inline link.', '链接不完整。')
        continue
      }
      const [base, hash = ''] = raw.split('#')
      if (/^\/[A-Za-z]:[\\/]/u.test(base)) {
        add('Extra slash before drive letter. Use a relative path.', '盘符前多了斜杠，请改用相对路径。')
        continue
      }
      let path
      try {
        path = resolveLink(arg, base.split('?')[0])
      } catch (e) {
        if (e.copy?.[0].includes('Invalid URI')) add('Invalid percent encoding.', '百分号编码无效。')
        else add('Unsafe or outside the project.', '绝对路径、无效路径或超出项目。')
        continue
      }
      if (!lookup.has(path)) {
        try {
          await files.info(path)
          lookup.set(path, true)
        } catch {
          signal.throwIfAborted()
          lookup.set(path, false)
        }
      }
      if (!lookup.get(path)) {
        missing++
        rows.push([
          'Line ' + line + ' · Missing or unreadable · ' + clean(path),
          '第 ' + line + ' 行 · 缺失或不可读 · ' + clean(path),
        ])
        continue
      }
      if (/^L\d/iu.test(hash)) {
        const range = /^L([1-9]\d*)(?:-L?([1-9]\d*))?$/iu.exec(hash)
        if (!range) {
          add('Invalid line range.', '行号格式无效。')
          continue
        }
        if (!lengths.has(path)) {
          try {
            const body = await files.text(path, 2 * 1024 * 1024)
            lengths.set(path, body ? body.split(/\r\n?|\n/u).length - Number(/[\r\n]$/u.test(body)) : 0)
          } catch {
            signal.throwIfAborted()
            lengths.set(path, null)
          }
        }
        const length = lengths.get(path)
        if (length === null) {
          add(
            'Cannot verify range. Check encoding or file size.',
            '行号无法验证，请检查编码或文件大小。',
          )
          continue
        }
        const last = Number(range[2] ?? range[1])
        if (Number(range[1]) > last || last > length) {
          add(
            'Out of range · ' + clean(hash) + ' / ' + quantity(length, 'line'),
            '行号越界 · ' + clean(hash) + ' / 共 ' + length + ' 行',
          )
          continue
        }
      } else if (hash) {
        add('File found. Check section anchor manually.', '文件存在，章节锚点请手动核对。')
        continue
      }
      valid++
    }
    const summary = [
      valid +
        ' valid · ' +
        missing +
        ' missing or unreadable · ' +
        other +
        ' to review · ' +
        skipped +
        ' skipped',
      '有效 ' + valid + ' · 缺失或不可读 ' + missing + ' · 待复核 ' + other + ' · 跳过 ' + skipped,
    ]
    return report(
      summary,
      rows.length > 20
        ? [...rows.slice(0, 20), ['Showing the first 20 issues.', '只列出前 20 项问题。']]
        : rows,
    )
  }
}

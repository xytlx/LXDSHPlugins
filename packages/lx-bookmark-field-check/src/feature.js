import { clean, limited, parts } from './limits.js'
import { openOffice, scan, invalid } from './office-parts.js'
export function create() {
  return async ({ files, arg, signal }) => {
    const pkg = await openOffice(files, parts(arg, 1)[0], ['docx'])
    const names = new Map(),
      targets = [],
      rows = []
    let unknown = 0
    for (const path of pkg.names()) {
      if (!/^word\/(?:document|header\d*|footer\d*|footnotes|endnotes)\.xml$/u.test(path)) continue
      signal.throwIfAborted()
      const stack = []
      function accept(raw) {
        const m = /^\s*(REF|PAGEREF|NOTEREF)\s+(?:"([^"]{1,256})"|([^\s\\"]{1,256}))/iu.exec(raw)
        if (m) targets.push({ path, kind: m[1].toUpperCase(), key: m[2] || m[3] })
        else if (/^\s*(REF|PAGEREF|NOTEREF)\b/iu.test(raw)) unknown++
      }
      scan(
        pkg.read(path),
        ['document', 'hdr', 'ftr', 'footnotes', 'endnotes'],
        (k, a) => {
          if (k === 'bookmarkStart') {
            const name = a['w:name'] ?? a.name
            if (!name || name.length > 256) invalid()
            const key = name.toLowerCase()
            names.set(key, (names.get(key) || 0) + 1)
          }
          const anchor = a['w:anchor'] ?? a.anchor
          if (k === 'hyperlink' && anchor) targets.push({ path, kind: 'HYPERLINK', key: anchor })
          if (k === 'fldSimple') accept(a['w:instr'] ?? a.instr ?? '')
          if (k !== 'fldChar') return
          const type = a['w:fldCharType'] ?? a.fldCharType
          if (type === 'begin') {
            if (stack.length >= 64) invalid()
            if (stack.length) stack.at(-1).nested = true
            stack.push({ text: '' })
          }
          if (type === 'separate' && stack.length) stack.at(-1).result = true
          if (type === 'end') {
            const field = stack.pop()
            if (!field || field.nested) unknown++
            else accept(field.text)
          }
        },
        undefined,
        (s, p) => {
          const field = stack.at(-1)
          if (p.at(-1) === 'instrText' && field && !field.result) {
            field.text += s
            if (field.text.length > 16384) invalid()
          }
        },
      )
      unknown += stack.length
    }
    let valid = 0,
      missing = 0,
      ambiguous = 0,
      dupes = 0
    for (const [key, n] of names)
      if (n > 1) {
        dupes++
        rows.push([
          'Duplicate bookmark · ' + clean(key) + ' × ' + n,
          '重名书签 · ' + clean(key) + ' × ' + n,
        ])
      }
    for (const { path, kind, key } of targets) {
      const count = names.get(key.toLowerCase()) ?? 0
      if (count === 1) {
        valid++
        continue
      }
      const label = path + ' · ' + kind + ' · ' + clean(key)
      if (count) ambiguous++
      else missing++
      rows.push([
        label + (count ? ' · ambiguous' : ' · missing'),
        label + (count ? ' · 重名' : ' · 缺失'),
      ])
    }
    rows.unshift([
      'Duplicate names ' + dupes + ' · unresolved fields ' + unknown,
      '重名 ' + dupes + ' · 未解析的域 ' + unknown,
    ])
    return limited(
      [
        'Valid ' + valid + ' · missing ' + missing + ' · ambiguous ' + ambiguous,
        '有效 ' + valid + ' · 缺失 ' + missing + ' · 歧义 ' + ambiguous,
      ],
      rows,
    )
  }
}

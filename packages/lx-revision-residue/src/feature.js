import { limited, parts } from './limits.js'
import { openOffice, scan, invalid } from './office-parts.js'
const names = /^word\/(?:document|header\d*|footer\d*|footnotes|endnotes)\.xml$/u
export function create() {
  return async ({ files, arg, signal }) => {
    const pkg = await openOffice(files, parts(arg, 1)[0], ['docx'])
    const comments = new Set(),
      references = new Set(),
      anchors = new Set(),
      rows = []
    const id = (a) => {
      const x = a['w:id'] ?? a.id
      if (!/^-?\d{1,12}$/u.test(x)) invalid()
      return x
    }
    if (pkg.has('word/comments.xml'))
      scan(pkg.read('word/comments.xml'), 'comments', (k, a) => {
        if (k === 'comment') {
          const key = id(a)
          if (comments.has(key)) invalid()
          comments.add(key)
        }
      })
    let added = 0,
      removed = 0,
      moves = 0,
      other = 0
    for (const name of pkg.names()) {
      if (!names.test(name)) continue
      signal.throwIfAborted()
      let add = 0,
        del = 0,
        move = 0,
        format = 0,
        markers = 0
      scan(pkg.read(name), ['document', 'hdr', 'ftr', 'footnotes', 'endnotes'], (k, a) => {
        if (k === 'ins') add++
        if (k === 'del') del++
        if (k === 'moveFrom' || k === 'moveTo') move++
        if (/PrChange$|^tblGridChange$/u.test(k)) format++
        if (k === 'commentReference') {
          references.add(id(a))
          markers++
        }
        if (k === 'commentRangeStart' || k === 'commentRangeEnd') anchors.add(id(a))
      })
      added += add
      removed += del
      moves += move
      other += format
      if (add || del || move || format || markers)
        rows.push([
          name +
            ' · +' +
            add +
            ' / −' +
            del +
            ' · move ' +
            move +
            ' · formatting ' +
            format +
            ' · references ' +
            markers,
          name +
            ' · 插入 ' +
            add +
            ' · 删除 ' +
            del +
            ' · 移动 ' +
            move +
            ' · 格式 ' +
            format +
            ' · 批注引用 ' +
            markers,
        ])
    }
    const linked = [...comments].filter((k) => references.has(k)).length
    const orphan = comments.size - linked,
      missing = [...new Set([...anchors, ...references])].filter((k) => !comments.has(k)).length
    const incomplete = [...anchors].filter((k) => !references.has(k)).length
    rows.unshift([
      'Comments · linked ' +
        linked +
        ' · orphan ' +
        orphan +
        ' · missing ' +
        missing +
        ' · ranges without reference ' +
        incomplete,
      '批注 · 已关联 ' +
        linked +
        ' · 孤立 ' +
        orphan +
        ' · 缺失 ' +
        missing +
        ' · 缺少引用的范围 ' +
        incomplete,
    ])
    return limited(
      [
        'Tracked markup · insertions ' +
          added +
          ' · deletions ' +
          removed +
          ' · moves ' +
          moves +
          ' · formatting ' +
          other,
        '修订标记 · 插入 ' + added + ' · 删除 ' + removed + ' · 移动 ' + moves + ' · 格式 ' + other,
      ],
      rows,
    )
  }
}

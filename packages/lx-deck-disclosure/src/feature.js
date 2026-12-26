import { openOffice, scan, relations, invalid } from './office-parts.js'
import { report } from './kit.js'

// Count nonblank text-bearing shapes in the notes body. Page numbers,
// slide thumbnails, dates, headers and footers are template placeholders.
function noteShapes(xml) {
  let count = 0,
    shape
  scan(
    xml,
    'notes',
    (k, a) => {
      if (k === 'sp') shape = { role: '', content: false }
      if (k === 'ph' && shape) shape.role = a.type || 'obj'
    },
    (k) => {
      if (k === 'sp' && shape) {
        if (shape.content && ['', 'body', 'obj'].includes(shape.role)) count++
        shape = null
      }
    },
    (s, parents) => {
      if (shape && parents.at(-1) === 't' && s.trim()) shape.content = true
    },
  )
  return count
}
function comments(xml) {
  let found = 0
  scan(xml, ['cmLst', 'commentList'], (k) => {
    if (k === 'cm' || k === 'comment') found++
  })
  return found
}
export function create() {
  return async ({ arg, files, signal }) => {
    const pkg = await openOffice(files, arg, ['pptx'])
    const main = 'ppt/presentation.xml',
      slides = [],
      seen = new Set()
    const rels = relations(pkg, main)
    scan(pkg.read(main), 'presentation', (k, a, parents) => {
      if (k !== 'sldId' || parents.at(-1) !== 'sldIdLst') return
      if (slides.length >= 500) invalid()
      slides.push(rels.get(a['r:id']))
    })
    if (!slides.length) invalid()
    const rows = []
    let hidden = 0,
      withNotes = 0,
      commentTotal = 0,
      unknown = 0
    for (const [i, slide] of slides.entries()) {
      signal.throwIfAborted()
      const label = ['Slide ' + (i + 1), '第 ' + (i + 1) + ' 页']
      if (slide?.kind !== 'slide' || !slide.found || seen.has(slide.path)) {
        rows.push({
          important: true,
          row: label.map((s, k) => s + [' · unverified', ' · 未核实'][k]),
        })
        unknown++
        continue
      }
      seen.add(slide.path)
      let hide = false,
        notes = 0,
        replies = 0,
        unsure = false
      scan(pkg.read(slide.path), 'sld', (k, a, parents) => {
        if (!parents.length) {
          hide = ['false', '0', 'off'].includes(a.show)
          if (a.show && !hide && !['true', '1', 'on'].includes(a.show)) unsure = true
        }
      })
      for (const link of relations(pkg, slide.path).values()) {
        if (link.kind !== 'notesSlide' && !/comment/iu.test(link.kind)) continue
        if (!link.found || seen.has(link.path)) {
          unsure = true
          continue
        }
        seen.add(link.path)
        if (link.kind === 'notesSlide') notes += noteShapes(pkg.read(link.path))
        else if (['comment', 'comments'].includes(link.kind)) replies += comments(pkg.read(link.path))
        else unsure = true
      }
      if (hide) hidden++
      if (notes) withNotes++
      if (unsure) unknown++
      commentTotal += replies
      const row = label.map(
        (s, j) =>
          s +
          ' · ' +
          (hide ? ['hidden', '隐藏'] : ['visible', '可见'])[j] +
          [' · notes ', ' · 备注 '][j] +
          notes +
          [' · comments ', ' · 批注 '][j] +
          replies +
          (unsure ? [' · unverified', ' · 未核实'][j] : ''),
      )
      rows.push({ important: Boolean(hide || notes || replies || unsure), row })
    }
    const orphan = [...pkg.names()].filter(
      (s) => /^ppt\/(?:notesSlides|comments)\/[^/]+\.xml$/u.test(s) && !seen.has(s),
    ).length
    const shown = (rows.length > 24 ? rows.filter((x) => x.important) : rows)
      .slice(0, 24)
      .map((x) => x.row)
    if (rows.length > 24)
      shown.push([
        'Up to 24 flagged slides in presentation order.',
        '按演示顺序列出最多 24 张需核对的幻灯片。',
      ])
    if (orphan)
      shown.unshift([
        'Unverified note or comment parts · ' + orphan,
        '未核实的备注或批注部件 · ' + orphan,
      ])
    return report(
      [
        slides.length +
          ' slides · hidden ' +
          hidden +
          ' · with notes ' +
          withNotes +
          ' · comments ' +
          commentTotal +
          ' · unverified ' +
          unknown,
        slides.length +
          ' 页 · 隐藏 ' +
          hidden +
          ' · 含备注 ' +
          withNotes +
          ' · 批注 ' +
          commentTotal +
          ' · 未核实 ' +
          unknown,
      ],
      shown,
    )
  }
}

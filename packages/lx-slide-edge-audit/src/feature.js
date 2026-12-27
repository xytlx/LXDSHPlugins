import { limited, parts } from './limits.js'
import { openOffice, scan, relations, invalid, yes } from './office-parts.js'
const containers = ['grpSp', 'sp', 'pic', 'cxnSp', 'graphicFrame', 'contentPart']
function integer(value) {
  return /^-?\d{1,13}$/u.test(value) ? Number(value) : NaN
}
function bounds(shape, groups) {
  if (!shape.xfrm || shape.unknown) return
  let { x, y, cx: w, cy: h } = shape
  if (!(w >= 0 && h >= 0)) return
  for (let i = groups.length - 1; i >= 0; i--) {
    const g = groups[i]
    if (!g.xfrm || g.unknown || !(g.childW > 0 && g.childH > 0 && g.cx > 0 && g.cy > 0)) return
    const sx = g.cx / g.childW,
      sy = g.cy / g.childH
    x = g.x + (x - g.childX) * sx
    y = g.y + (y - g.childY) * sy
    w *= sx
    h *= sy
  }
  if (![x, y, w, h].every((n) => Number.isFinite(n) && Math.abs(n) <= 1e14)) return
  return [x, y, x + w, y + h]
}
export function create() {
  return async ({ files, arg, signal }) => {
    const pkg = await openOffice(files, parts(arg, 1)[0], ['pptx'])
    const main = 'ppt/presentation.xml',
      rels = relations(pkg, main),
      slides = [],
      rows = []
    let width, height
    scan(pkg.read(main), 'presentation', (k, a, p) => {
      if (k === 'sldSz') {
        width = integer(a.cx)
        height = integer(a.cy)
      }
      if (k === 'sldId' && p.at(-1) === 'sldIdLst') {
        const ref = rels.get(a['r:id'])
        if (!ref?.found || ref.kind !== 'slide' || slides.length >= 500) invalid()
        slides.push(ref.path)
      }
    })
    if (!slides.length || !(width > 0 && height > 0)) invalid()
    let inside = 0,
      partial = 0,
      out = 0,
      unknown = 0
    for (const [i, path] of slides.entries()) {
      signal.throwIfAborted()
      const stack = []
      scan(
        pkg.read(path),
        'sld',
        (k, a, p) => {
          if (containers.includes(k) && ['spTree', 'grpSp'].includes(p.at(-1))) {
            stack.push({ kind: k, depth: p.length, id: '?' })
            return
          }
          const item = stack.at(-1)
          if (!item) return
          if (k === 'cNvPr' && /^\d{1,12}$/u.test(a.id)) item.id = a.id
          if (k === 'xfrm' && ['spPr', 'grpSpPr', 'graphicFrame'].includes(p.at(-1))) {
            if (
              item.xfrm ||
              (a.rot !== undefined && integer(a.rot) !== 0) ||
              yes(a.flipH) ||
              yes(a.flipV)
            )
              item.unknown = true
            item.xfrm = true
            item.at = p.length + 1
          }
          if (p.at(-1) !== 'xfrm' || p.length !== item.at) return
          if (k === 'off') {
            item.x = integer(a.x)
            item.y = integer(a.y)
          }
          if (k === 'ext') {
            item.cx = integer(a.cx)
            item.cy = integer(a.cy)
          }
          if (k === 'chOff') {
            item.childX = integer(a.x)
            item.childY = integer(a.y)
          }
          if (k === 'chExt') {
            item.childW = integer(a.cx)
            item.childH = integer(a.cy)
          }
        },
        (k, p) => {
          const shape = stack.at(-1)
          if (!shape || k !== shape.kind || p.length !== shape.depth) return
          stack.pop()
          if (k === 'grpSp') return
          const ref = 'S' + (i + 1) + ' #' + shape.id + ' · ',
            rect = bounds(shape, stack)
          if (!rect) {
            unknown++
            rows.push([ref + 'unknown geometry', ref + '几何未知'])
            return
          }
          const [l, t, r, b] = rect
          const edges = [
            [l < 0, 'left', '左'],
            [r > width, 'right', '右'],
            [t < 0, 'top', '上'],
            [b > height, 'bottom', '下'],
          ].filter((v) => v[0])
          if (!edges.length) {
            inside++
            return
          }
          const absent = r <= 0 || b <= 0 || l >= width || t >= height
          if (absent) out++
          else partial++
          rows.push([
            ref + (absent ? 'outside' : 'clipped') + ' · ' + edges.map((v) => v[1]).join(' / '),
            ref + (absent ? '完全越界' : '部分越界') + ' · ' + edges.map((v) => v[2]).join(' / '),
          ])
        },
      )
    }
    return limited(
      [
        'Inside ' +
          inside +
          ' · clipped ' +
          partial +
          ' · outside ' +
          out +
          ' · unknown ' +
          unknown,
        '在内 ' + inside + ' · 部分越界 ' + partial + ' · 完全越界 ' + out + ' · 未知 ' + unknown,
      ],
      rows,
    )
  }
}

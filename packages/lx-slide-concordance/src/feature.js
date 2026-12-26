import { quantity, segments, problem, report } from './kit.js'
import { parts, invalid } from './parts.js'
import { scan } from './markup.js'
const shapeTags = new Set(['p:sp', 'p:pic', 'p:graphicFrame', 'p:cxnSp', 'p:grpSp'])
function unit(value, signed = false) {
  if (!/^-?\d{1,15}$/u.test(value) || (!signed && Number(value) < 0)) invalid()
  return Number(value)
}
function deck(bytes) {
  const get = parts(bytes)
  const ids = [],
    links = new Map()
  let page = '—',
    shapeCount = 0
  scan(get('ppt/presentation.xml'), 'p:presentation', (name, a, parent) => {
    if (name === 'p:sldId' && parent.at(-1) === 'p:sldIdLst') {
      if (!a['r:id'] || ids.length >= 120 || ids.includes(a['r:id'])) invalid()
      ids.push(a['r:id'])
    }
    if (name === 'p:sldSz') page = unit(a.cx) + ' × ' + unit(a.cy)
  })
  if (!ids.length) invalid()
  scan(get('ppt/_rels/presentation.xml.rels'), 'Relationships', (name, a) => {
    if (name !== 'Relationship' || !a.Type?.endsWith('/slide')) return
    const path = a.Target?.replace(/^\/ppt\//u, '')
    if (
      !a.Id ||
      links.has(a.Id) ||
      !/^slides\/slide\d+\.xml$/u.test(path) ||
      a.TargetMode === 'External'
    )
      invalid()
    links.set(a.Id, 'ppt/' + path)
  })
  const pages = ids.map((id) => {
    const path = links.get(id)
    if (!path) invalid()
    const shapes = new Map(),
      stack = []
    let tree = false
    scan(
      get(path),
      'p:sld',
      (key, a, parent) => {
        if (key === 'p:spTree') tree = true
        if (shapeTags.has(key)) {
          if (++shapeCount > 6000) invalid()
          stack.push({
            type: key,
            id: null,
            position: '—',
            dimensions: '—',
            rotation: '—',
            sizes: new Set(),
            faces: new Set(),
            colors: new Set(),
          })
        }
        const shape = stack.at(-1)
        if (!shape) return
        const add = (group, s) => {
          if (typeof s !== 'string' || s.length > 256 || group.size >= 1000) invalid()
          group.add(s)
        }
        if (key === 'p:cNvPr') {
          if (shape.id !== null) invalid()
          shape.id = unit(a.id)
        }
        const coordinate = ['a:xfrm', 'p:xfrm'].includes(parent.at(-1))
        if (coordinate && (key === 'a:off' || key === 'p:off'))
          shape.position = unit(a.x, true) + ', ' + unit(a.y, true)
        if (coordinate && (key === 'a:ext' || key === 'p:ext'))
          shape.dimensions = unit(a.cx) + ' × ' + unit(a.cy)
        if ((key === 'a:xfrm' || key === 'p:xfrm') && a.rot !== undefined)
          shape.rotation = String(unit(a.rot, true) / 60000)
        if (['a:rPr', 'a:defRPr', 'a:endParaRPr'].includes(key) && a.sz !== undefined)
          add(shape.sizes, String(unit(a.sz) / 100))
        if (['a:latin', 'a:ea', 'a:cs'].includes(key) && a.typeface)
          add(shape.faces, key + ':' + a.typeface)
        if (['a:srgbClr', 'a:schemeClr', 'a:sysClr', 'a:prstClr'].includes(key) && a.val)
          add(shape.colors, key + ':' + a.val)
      },
      (key) => {
        if (!shapeTags.has(key)) return
        const value = stack.pop()
        if (value.id === null || shapes.has(value.id)) invalid()
        shapes.set(value.id, value)
      },
    )
    if (!tree || stack.length) invalid()
    return shapes
  })
  return { page, pages, shapeCount }
}
const values = (s) => [...s].sort()
function same(a, b) {
  return a.size === b.size && [...a].every((key) => b.has(key))
}
const points = (s) =>
  s.size ? values(s).slice(0, 8).join(', ') + (s.size > 8 ? ' …' : '') + ' pt' : '—'
export function create() {
  return async ({ arg, files }) => {
    const names = segments(arg, 2)
    if (names.length !== 2 || !names.every((name) => /\.pptx$/iu.test(name)))
      problem('Enter two .pptx paths separated by |.', '请用 | 分隔两份 .pptx 的相对路径。')
    const a = deck(await files.bytes(names[0], 20971520)),
      b = deck(await files.bytes(names[1], 20971520))
    const rows = []
    let count = 0
    const push = (en, zh) => {
      count++
      if (rows.length < 14) rows.push([en, zh])
    }
    if (a.page !== b.page)
      push(
        'Slide size (EMU) · ' + a.page + ' → ' + b.page,
        '幻灯片尺寸（EMU）· ' + a.page + ' → ' + b.page,
      )
    for (let i = 0; i < Math.max(a.pages.length, b.pages.length); i++) {
      const p = a.pages[i],
        q = b.pages[i]
      const en = 'Slide ' + (i + 1),
        zh = '第 ' + (i + 1) + ' 页'
      if (!p || !q) {
        push(en + (p ? ' removed' : ' added'), zh + (p ? ' 移除' : ' 新增'))
        continue
      }
      for (const id of new Set([...p.keys(), ...q.keys()])) {
        const before = p.get(id),
          after = q.get(id)
        const note = (title, label, extra = '') =>
          push(
            en + ' · shape ' + id + ' · ' + title + extra,
            zh + ' · 形状 ' + id + ' · ' + label + extra,
          )
        if (!before || !after) {
          note(before ? 'removed' : 'added', before ? '移除' : '新增')
          continue
        }
        if (before.type !== after.type) note('shape type', '形状类型')
        for (const [key, e, c] of [
          ['position', 'position (EMU)', '位置（EMU）'],
          ['dimensions', 'size (EMU)', '尺寸（EMU）'],
          ['rotation', 'rotation (°)', '旋转角（°）'],
        ])
          if (before[key] !== after[key]) note(e, c, ' · ' + before[key] + ' → ' + after[key])
        if (!same(before.sizes, after.sizes))
          note('font size', '字号', ' · ' + points(before.sizes) + ' → ' + points(after.sizes))
        if (!same(before.faces, after.faces)) note('font family set changed', '显式字体集合变化')
        if (!same(before.colors, after.colors)) note('color references changed', '颜色引用集合变化')
      }
    }
    if (count > 14) rows.push(['Showing the first 14 changes.', '仅显示前 14 处变化。'])
    rows.push([
      'Explicit properties only. Review rendered slides separately.',
      '仅核对显式属性，请另行检查渲染效果。',
    ])
    const slides = a.pages.length + ' → ' + b.pages.length
    return report(
      [quantity(count, 'change') + ' · slides ' + slides, count + ' 处变化 · 页数 ' + slides],
      rows,
    )
  }
}

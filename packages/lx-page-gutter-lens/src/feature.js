import { openOffice, scan, invalid, relations, yes } from './office-parts.js'
import { report } from './kit.js'
function value(a, k, fallback) {
  const s = a?.['w:' + k] ?? a?.[k]
  if (s === undefined) return fallback
  return /^-?\d{1,9}$/u.test(s) ? Number(s) : NaN
}
const mm = (n) => ((n * 25.4) / 1440).toFixed(1)
const dimensions = (x, y) => mm(x) + ' × ' + mm(y) + ' mm'
export function create() {
  return async ({ files, arg }) => {
    const pkg = await openOffice(files, arg, ['docx'])
    const sections = []
    const settings = [...relations(pkg, 'word/document.xml').values()].find(
      (t) => t.kind === 'settings',
    )
    let topGutter = false,
      section = null
    if (settings?.found)
      scan(pkg.read(settings.path), 'settings', (k, a, parents) => {
        if (k === 'gutterAtTop' && parents.length === 1) topGutter = yes(a['w:val'] ?? '1')
      })
    scan(
      pkg.read('word/document.xml'),
      'document',
      (k, a, parents) => {
        if (
          k === 'sectPr' &&
          ['body', 'pPr'].includes(parents.at(-1)) &&
          !parents.some((s) => s.endsWith('Change'))
        ) {
          if (section || sections.length >= 500) invalid()
          section = { depth: parents.length }
        }
        if (!section || parents.length !== section.depth + 1 || parents.at(-1) !== 'sectPr') return
        if (k === 'pgSz') section.size = a
        if (k === 'pgMar') section.margin = a
      },
      (k, parents) => {
        if (
          section &&
          section.depth === parents.length &&
          k === 'sectPr' &&
          ['body', 'pPr'].includes(parents.at(-1))
        ) {
          sections.push(section)
          section = null
        }
      },
    )
    if (!sections.length)
      return report(['Unknown · no explicit section size', '未知 · 未找到明确的节设置'])
    let previous = '',
      changes = 0,
      review = 0
    const rows = []
    for (const [i, { size, margin }] of sections.entries()) {
      const w = value(size, 'w'),
        h = value(size, 'h')
      const type = size?.['w:orient'] ?? size?.orient ?? 'portrait'
      const landscape = type === 'landscape'
      const tags = []
      let available = ''
      const add = (en, zh) => tags.push([en, zh])
      const left = value(margin, 'left'),
        right = value(margin, 'right'),
        top = value(margin, 'top'),
        bottom = value(margin, 'bottom'),
        gutter = value(margin, 'gutter', 0)
      if (w === undefined || h === undefined) add('Unknown size', '尺寸未知')
      else if (!(w > 0 && h > 0)) add('Invalid size', '尺寸无效')
      else {
        if (!['landscape', 'portrait'].includes(type) || (w !== h && landscape !== w > h))
          add('Check orientation', '请核对方向')
        const key = w + 'x' + h + '-' + type
        if (previous && key !== previous) {
          add('Paper changed', '纸张变化')
          changes++
        }
        previous = key
        if (
          ![left, right, top, bottom, gutter].every(Number.isFinite) ||
          Math.min(left, right, gutter) < 0 ||
          (settings && !settings.found)
        ) {
          add('Unknown margins', '边距未知')
        } else {
          const x = w - left - right - (topGutter ? 0 : gutter)
          const y = h - Math.abs(top) - Math.abs(bottom) - (topGutter ? gutter : 0)
          if (x <= 0 || y <= 0) add('No usable area', '可用区域不足')
          else available = dimensions(x, y)
          if (top < 0 || bottom < 0) add('Fixed text boundary', '正文边界固定')
        }
      }
      if (tags.length) review++
      const dim = w > 0 && h > 0 ? dimensions(w, h) : ''

      rows.push(
        [0, 1].map((j) =>
          [
            j ? '第 ' + (i + 1) + ' 节' : 'Section ' + (i + 1),
            dim ? (landscape ? ['Landscape', '横向'] : ['Portrait', '纵向'])[j] : '',
            dim,
            available ? ['usable ', '可用 '][j] + available : '',
            ...tags.map((t) => t[j]),
          ]
            .filter(Boolean)
            .join(' · '),
        ),
      )
    }
    if (rows.length > 24) rows.splice(24, Infinity, ['First 24 sections shown.', '只显示前 24 节。'])
    return report(
      [
        'Sections ' + sections.length + ' · paper changes ' + changes + ' · review ' + review,
        sections.length + ' 节 · 纸张变化 ' + changes + ' · 需核对 ' + review,
      ],
      rows,
    )
  }
}

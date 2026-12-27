import { scan, relations, invalid, yes } from './office-parts.js'
export function workbook(pkg) {
  const info = { epoch: false, manual: false, sheets: [], other: 0 }
  const entries = relations(pkg, 'xl/workbook.xml')
  let index = 0
  scan(pkg.read('xl/workbook.xml'), 'workbook', (k, a, parents) => {
    if (k === 'workbookPr') info.epoch = yes(a.date1904)
    if (k === 'calcPr') info.manual = a.calcMode === 'manual'
    if (k !== 'sheet' || parents.at(-1) !== 'sheets') return
    if (++index > 256) invalid()
    const link = entries.get(a['r:id'])
    if (!link?.found) invalid()
    if (link.kind !== 'worksheet') {
      info.other++
      return
    }
    info.sheets.push({ index, path: link.path })
  })
  const style = [...entries.values()].find((t) => t.kind === 'styles')
  if (!index) invalid()
  return { ...info, styles: style?.found ? style.path : null }
}
export function cells(pkg, book, signal, visit) {
  let total = 0
  for (const { path, index } of book.sheets) {
    signal.throwIfAborted()
    let cell = null,
      row = 0,
      column = 0
    scan(
      pkg.read(path),
      'worksheet',
      (k, a, parents) => {
        if (k === 'row' && parents.at(-1) === 'sheetData') {
          column = 0
          row = a.r === undefined ? row + 1 : Number(a.r)
          if (!Number.isInteger(row) || row < 1 || row > 1048576) invalid()
        }
        if (k === 'c' && parents.at(-1) === 'row' && parents.at(-2) === 'sheetData') {
          if (++total > 400000 || cell) invalid()
          if (a.r) {
            const code = /^([A-Z]{1,3})[1-9]\d{0,6}$/u.exec(a.r)
            if (!code) invalid()
            column = 0
            for (const letter of code[1]) column = column * 26 + letter.charCodeAt(0) - 64
          } else column++
          if (column > 16384) invalid()
          let label = ''
          for (let n = column; n > 0; n = Math.floor((n - 1) / 26))
            label = String.fromCharCode(65 + ((n - 1) % 26)) + label
          const id = a.r || label + row
          cell = {
            ref: 'S' + index + '!' + id,
            type: a.t || 'n',
            style: Number(a.s || 0),
            formula: false,
            stored: false,
            value: '',
          }
        }
        if (!cell || parents.at(-1) !== 'c') return
        if (k === 'f') cell.formula = true
        if (k === 'v') {
          if (cell.stored) invalid()
          cell.stored = true
        }
      },
      (k, parents) => {
        if (cell && k === 'c' && parents.at(-1) === 'row') {
          cell.value = cell.value.trim()
          visit(cell)
          cell = null
        }
      },
      (s, parents) => {
        if (cell && parents.at(-1) === 'v' && parents.at(-2) === 'c') cell.value += s
      },
    )
  }
}

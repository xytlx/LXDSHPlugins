export async function solve(d, h) {
  const { row, need, list, text, tr, file, size, ok, path } = h
  need(Number.isInteger(d.budget) && d.budget >= 32 && d.budget <= 4000000)
  let part = '',
    n = 0
  const flush = () => {
    if (part) {
      file('handoff-' + String(++n).padStart(3, '0') + '.md', part)
      part = ''
    }
  }
  for (const item of list(d.items)) {
    if (item.selected === false) {
      row('removed', text(item.source), text(item.kind))
      continue
    }
    const label = text(item.source),
      kind = text(item.kind)
    const value = '[' + kind + ' · ' + label + '] ' + text(item.text) + '\n\n'
    if (size(part + value) > d.budget) flush()
    if (size(value) > d.budget) {
      let bytes = 0
      for (const c of value) {
        const b = size(c)
        if (bytes + b > d.budget) {
          flush()
          bytes = 0
        }
        part += c
        bytes += b
      }
    } else part += value
    row('included', label, kind + ' · ' + size(value) + ' B')
  }
  flush()
  need(n, 'Select at least one item.', '请至少选择一项。')
}

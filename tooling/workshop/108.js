export async function solve(d, h) {
  const { row, need, list, text, tr, file, size, ok, path } = h
  const batches = []
  let sum = 0
  need(Number.isSafeInteger(d.limit) && d.limit > 0)
  for (const [i, n] of list(d.sizes).entries()) {
    need(Number.isSafeInteger(n) && n > 0)
    if (n > d.limit) {
      row('blocked', '#' + (i + 1), n + ' B')
      continue
    }
    if (!batches.length || sum + n > d.limit || batches.at(-1).length >= 10) {
      batches.push([])
      sum = 0
    }
    batches.at(-1).push(i)
    sum += n
    row('included', '#' + (i + 1), n + ' B · ' + tr('Batch ', '批次 ') + batches.length)
  }
  file('batches.json', batches)
  file(
    'budget.json',
    batches.map((items) => ({
      items,
      remaining: d.limit - items.reduce((sum, i) => sum + d.sizes[i], 0),
    })),
  )
  return { batches }
}

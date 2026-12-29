export async function solve(d, h) {
  const { row, need, list, text, tr, file, size, ok, path } = h
  const { free, reserve, per, planned } = d
  need(
    [free, reserve, per, planned].every((n) => Number.isFinite(n) && n >= 0 && n < 1e9) &&
      per >= 1 / 1073741824 &&
      Number.isInteger(planned) &&
      planned >= 1 &&
      planned <= 10000,
  )
  const capacity = Math.floor(Math.max(0, free - reserve) / per),
    gap = Math.max(0, reserve + planned * per - free)
  const batches = []
  if (capacity)
    for (let left = planned; left > 0; left -= capacity) batches.push(Math.min(left, capacity))
  row(gap ? 'blocked' : 'verified', tr('Shortfall', '缺口'), +gap.toFixed(4) + ' GiB')
  row(
    'capacity',
    tr('Maximum parallel sessions', '最大并发'),
    Math.min(capacity, planned) + ' / ' + planned,
  )
  row(
    'review',
    tr('Recheck free space between batches', '每批结束复核可用空间'),
    batches.slice(0, 30).join(' + ') + (batches.length > 30 ? '…' : ''),
  )
  row(
    'review',
    d.measured === true ? tr('Measured input', '输入为实测值') : tr('Assumption', '假设情景'),
    per + ' GiB',
  )
  file('capacity.json', {
    measured: d.measured === true,
    free,
    reserve,
    per,
    planned,
    capacity,
    gap,
    batches,
  })
  return {
    capacity,
    gap,
    bars: [
      [tr('Available', '可用'), free, 'GiB'],
      [tr('Reserved', '保留'), reserve, 'GiB'],
      [tr('Snapshots', '快照'), planned * per, 'GiB'],
    ],
  }
}

import { history, natural } from './history.js'
import { report, problem } from './kit.js'
export const create = history((events) => {
  const originals = new Map(),
    images = new Map()
  let duplicates = 0,
    invalid = 0,
    scanned = 0
  for (const e of events) {
    if (e.type === 'user/message' || e.type === 'tool/result') {
      originals.set(e.seq, e)
      continue
    }
    if (e.type !== 'image/offload') continue
    if (!Array.isArray(e.d.targets) || !e.d.targets.length) {
      invalid++
      continue
    }
    for (const target of e.d.targets) {
      if (
        !natural(target?.seq) ||
        !Array.isArray(target.imageIndexes) ||
        !target.imageIndexes.length
      ) {
        invalid++
        continue
      }
      for (const i of target.imageIndexes) {
        if (++scanned > 30000) problem('Too many image references.', '图片引用过多，请缩小范围。')
        if (!natural(i) || !natural(i + 1)) {
          invalid++
          continue
        }
        const key = target.seq + '-' + i
        if (images.has(key)) {
          images.get(key).n++
          duplicates++
          continue
        }
        images.set(key, {
          e: originals.get(target.seq),
          seq: target.seq,
          index: i + 1,
          n: 1,
          at: e.seq,
        })
      }
    }
  }
  const rows = [
    [
      'Image numbers start at 1. No image content is opened. Invalid ' + invalid,
      '图片从 1 开始编号。未打开图片内容。异常 ' + invalid,
    ],
  ]
  if (!images.size)
    return report(['No offload targets recorded here.', '范围内未见图片卸载目标。'], rows)
  for (const item of [...images.values()].reverse()) {
    const p = 'T' + (natural(item.e?.turn) ? item.e.turn : '?') + ' · @' + item.seq + ' · '
    const q = item.index + ' · ×' + item.n + ' · @' + item.at
    rows.push([
      p + 'image ' + q + (item.e ? '' : ' · original unknown'),
      p + '图片 ' + q + (item.e ? '' : ' · 原消息未知'),
    ])
  }
  rows.push([
    'Locations point to the original message, image and first offload event.',
    '位置依次为原消息、图片及首次卸载事件。',
  ])
  return report(
    [
      images.size + ' distinct · ' + duplicates + ' repeated',
      images.size + ' 个图片位置 · 重复 ' + duplicates + ' 次',
    ],
    rows,
  )
})

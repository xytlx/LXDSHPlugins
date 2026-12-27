import { history, visible } from './history.js'
import { report } from './kit.js'
function signals(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return [false, false]
  const cursor = value.nextCursor ?? value.next_cursor ?? value.continuationToken
  return [
    value.truncated === true || value.isTruncated === true || value.outputTruncated === true,
    value.hasMore === true ||
      value.has_more === true ||
      (typeof cursor === 'string' && !!cursor.trim()) ||
      (Number.isSafeInteger(value.remaining) && value.remaining > 0) ||
      (Number.isSafeInteger(value.nextOffset) && value.nextOffset > 0),
  ]
}
export const create = history((events) => {
  const rows = []
  let results = 0,
    cut = 0,
    page = 0,
    hint = 0,
    short = 0
  for (const e of events) {
    if (e.type !== 'tool/result') continue
    results++
    const m = e.d.meta,
      tags = [m, m?.output, m?.pagination, m?.result]
    let clue = false,
      budget = 8192,
      clipped = false
    for (const text of visible(e.d.message?.content)) {
      if (text.length > budget) clipped = true
      const sample =
        text.length <= budget
          ? text
          : text.slice(0, Math.ceil(budget / 2)) +
            text.slice(-Math.floor(budget / 2) || text.length)
      if (text.length <= budget && /^\s*\{/u.test(sample)) {
        try {
          const o = JSON.parse(sample)
          tags.push(o, o?.pagination, o?.result)
        } catch {
          /* ordinary text */
        }
      }
      clue ||=
        /\b(?:truncated|more (?:lines|results|pages) (?:available|remain)|output limit reached)\b|已截断|内容过长|还有更多结果/iu.test(
          sample,
        )
      budget -= sample.length
      if (budget <= 0) {
        clipped = true
        break
      }
    }
    if (clipped) short++
    const data = tags.map(signals),
      a = data.some((x) => x[0]),
      b = data.some((x) => x[1])
    if (!a && !b && !clue) continue
    const id = '@' + e.seq + ' · '
    const en = [],
      zh = []
    if (a) {
      cut++
      en.push('Truncated flag')
      zh.push('截断标志')
    }
    if (b) {
      page++
      en.push('Page remaining')
      zh.push('分页未尽')
    }
    if (!a && !b) {
      hint++
      en.push('Hint only, verify text')
      zh.push('仅文字提示，需复核')
    }
    rows.push([id + en.join(' + '), id + zh.join(' + ')])
  }
  const n = rows.length
  return report(
    [
      n +
        ' flagged / ' +
        results +
        ' results · ' +
        cut +
        ' truncated · ' +
        page +
        ' pages · ' +
        hint +
        ' hints · ' +
        short +
        ' sampled',
      results +
        ' 条结果中 ' +
        n +
        ' 条需复核 · 截断 ' +
        cut +
        ' · 分页 ' +
        page +
        ' · 提示 ' +
        hint +
        ' · 部分抽样 ' +
        short,
    ],
    rows.reverse(),
  )
})

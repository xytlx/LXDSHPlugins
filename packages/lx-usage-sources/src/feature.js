import { history, natural } from './history.js'
import { report, problem } from './kit.js'
import { sample } from './usage.js'
const categories = new Map([
  ['assistant/message', ['Replies', '回复']],
  ['compaction/summary', ['Compaction', '压缩']],
  ['assistant/attempt', ['Attempts without a reply', '未形成回复的尝试']],
  ['session/title-llm-request', ['Title requests', '标题请求']],
  ['web/deepseek-search-llm-request', ['Web requests', '搜索请求']],
])
export const create = history((events) => {
  const ledger = new Map()
  let input = 0,
    output = 0,
    missing = 0,
    known = 0,
    partial = 0,
    reads = 0,
    writes = 0,
    hasRead = false,
    hasWrite = false,
    inexact = 0
  for (const e of events) {
    if (!categories.has(e.type)) continue
    const row = ledger.get(e.type) || { count: 0, missing: 0, input: 0, output: 0 }
    ledger.set(e.type, row)
    const x = sample(e)
    if (!x) {
      missing++
      row.missing++
      continue
    }
    if (!x.detailed) partial++
    if (!x.exact) inexact++
    if (x.read !== undefined) {
      reads += x.read
      hasRead = true
    }
    if (x.write !== undefined) {
      writes += x.write
      hasWrite = true
    }
    row.count++
    known++
    row.input += x.input
    row.output += x.out
    input += x.input
    output += x.out
    if (!natural(input) || !natural(output))
      problem('The recorded totals exceed the numeric range.', '记录合计超出可计算的数值范围。')
  }
  const rows = [
    ['Measured ' + known + ' · missing ' + missing, '有用量 ' + known + ' · 缺用量 ' + missing],
  ]
  if (known) {
    const read = hasRead ? reads : '?',
      write = hasWrite ? writes : '?'
    rows.push([
      'Cache reads ' + read + ' · writes ' + write + ' · incomplete split ' + partial,
      '缓存读取 ' + read + ' · 写入 ' + write + ' · 明细不全 ' + partial,
    ])
    if (inexact)
      rows.push([
        'Input is a lower bound for ' + inexact + ' records.',
        '其中 ' + inexact + ' 条输入仅为已知下限。',
      ])
  }
  for (const [k, item] of ledger) {
    const [en, zh] = categories.get(k)
    const i = item.count ? item.input : '?',
      o = item.count ? item.output : '?'
    rows.push([
      en + ' · ' + i + ' in · ' + o + ' out · missing ' + item.missing,
      zh + ' · 输入 ' + i + ' · 输出 ' + o + ' · 缺用量 ' + item.missing,
    ])
  }
  rows.push([
    'Source records only. Requests without both counts are excluded. No child sessions or billing estimates.',
    '仅核对来源记录。未同时报告输入和输出的项目不计入合计。未合并子会话，不估算账单。',
  ])
  return report(
    known
      ? [
          'Known · ' + input + ' in · ' + output + ' out',
          '已知合计 · 输入 ' + input + ' · 输出 ' + output,
        ]
      : ['No usable usage records.', '没有可用的用量记录。'],
    rows,
  )
})

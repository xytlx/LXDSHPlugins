import { history, natural, visible } from './history.js'
import { quantity, report } from './kit.js'
const endings = new Map([
  ['completed', '完成'],
  ['aborted', '中止'],
  ['blocked', '被阻止'],
  ['error', '错误'],
  ['max-tokens', '达到输出上限'],
  ['interrupted', '中断'],
  ['forked', '分支结束'],
])
export const create = history((events) => {
  const turns = new Map()
  for (const { type, d, seq } of events) {
    if (
      !natural(d.turn) ||
      !['turn/start', 'turn/end', 'assistant/message', 'tool/call', 'assistant/attempt'].includes(
        type,
      )
    )
      continue
    let x = turns.get(d.turn)
    if (!x) {
      x = { first: seq, tools: 0 }
      turns.set(d.turn, x)
    }
    x.last = seq
    if (type === 'turn/start') x.start = true
    if (type === 'turn/end') x.ending = endings.has(d.reason?.kind) ? d.reason.kind : 'unknown'
    if (type === 'assistant/message') {
      if (visible(d.message?.content).some((v) => v.trim())) x.text = true
      if (d.interrupted) x.partial = true
    }
    if (type === 'tool/call') x.tools++
  }
  if (!turns.size) return report(['No turn records in this range.', '范围内未见回合记录。'])
  let review = 0
  const rows = [...turns].reverse().map(([turn, x]) => {
    if (!x.start || !x.text || x.ending !== 'completed' || x.partial) review++
    const left = 'T' + turn + ' · '
    const range = ' · @' + x.first + '–@' + x.last
    return [
      left +
        (x.ending || 'no end') +
        (x.text ? ' · text' : ' · no text') +
        ' · ' +
        quantity(x.tools, 'tool') +
        (!x.start ? ' · no start' : '') +
        (x.partial ? ' · interrupted output' : '') +
        range,
      left +
        (x.ending ? endings.get(x.ending) || '未知原因' : '未见结尾') +
        (x.text ? ' · 有可见文字' : ' · 无可见文字') +
        ' · ' +
        x.tools +
        ' 次工具' +
        (!x.start ? ' · 未见起点' : '') +
        (x.partial ? ' · 输出中断' : '') +
        range,
    ]
  })
  return report(
    [
      quantity(turns.size, 'turn') + ' · review ' + review,
      turns.size + ' 个回合 · 建议复核 ' + review,
    ],
    [
      [
        'Check the newest rows first. A missing end can mean the turn is still active.',
        '先看最近回合。未见结尾也可能是回合仍在运行。',
      ],
      ...rows,
    ],
  )
})

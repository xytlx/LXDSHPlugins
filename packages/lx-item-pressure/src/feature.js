import { report, problem } from './kit.js'
const roles = new Map([
  ['assistant', '助手'],
  ['user', '用户'],
  ['system', '系统'],
  ['developer', '开发者'],
  ['tool', '工具'],
  ['other', '其他'],
])
const blockTypes = new Map([
  ['text', '文本'],
  ['reasoning', '推理'],
  ['image', '图片'],
  ['tool-call', '工具调用'],
  ['tool-result', '工具结果'],
  ['other', '其他'],
])
export function create() {
  return async ({ arg, agent, signal }) => {
    if (!/^[1-9]\d{0,6}$/u.test(arg))
      problem('Specify an integer limit from 1 to 9999999.', '请填入 1 到 9999999 的整数阈值。')
    const limit = Number(arg)
    const over = () => problem('Too many items to count in this projection.', '当前投影的条目过多。')
    const s = agent.session
    if (s?.surface?.nodes?.length > 50000) over()
    const records = s?.deriveMessages?.()
    if (!Array.isArray(records))
      return report(['Request projection unavailable.', '当前请求投影不可用。'])
    if (records.length > 50000) over()
    const counts = new Map(),
      blocks = new Map()
    let total = 0
    function tally(key, types, map) {
      const label = types.has(key) ? key : 'other'
      map.set(label, (map.get(label) || 0) + 1)
    }
    for (const item of records) {
      signal.throwIfAborted()
      if (!Array.isArray(item.content))
        problem(
          'Unexpected message structure. Check your Host version.',
          '消息结构异常，请核对宿主版本。',
        )
      tally(item.role, roles, counts)
      total += item.content.length
      if (total > 250000) over()
      for (const block of item.content) tally(block?.type, blockTypes, blocks)
    }
    const compare = (n, en, zh) => {
      const d = limit - n
      return [
        en + ' · ' + (d === 0 ? 'at limit' : Math.abs(d) + (d > 0 ? ' left' : ' over')),
        zh + (d === 0 ? '已达阈值' : (d > 0 ? '尚余 ' : '超出 ') + Math.abs(d)),
      ]
    }
    const rows = [
      compare(records.length, 'Messages', '消息'),
      compare(total, 'Blocks', '内容块'),
      [
        'Before gateway conversion. These counts are not tokens or exact billed items.',
        '网关转换前的估算，不能代替 token 或实际计费条目。',
      ],
    ]
    for (const [map, types, titles] of [
      [counts, roles, ['Messages', '消息']],
      [blocks, blockTypes, ['Blocks', '内容块']],
    ]) {
      if (!map.size) continue
      const top = [...map.entries()].sort((a, b) => b[1] - a[1])
      rows.push(
        titles.map(
          (label, i) =>
            label + ' · ' + top.map(([k, v]) => (i ? types.get(k) : k) + ' · ' + v).join(' / '),
        ),
      )
    }
    return report(
      [
        records.length + ' messages · ' + total + ' blocks · limit ' + limit,
        records.length + ' 条消息 · ' + total + ' 个内容块 · 阈值 ' + limit,
      ],
      rows,
    )
  }
}

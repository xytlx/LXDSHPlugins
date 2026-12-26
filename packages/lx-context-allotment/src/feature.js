import { quantity, report } from './kit.js'

const groups = new Map([
  ['system/message', ['System', '系统消息']],
  ['developer/message', ['Developer', '开发者消息']],
  ['user/message', ['User', '用户消息']],
  ['assistant/message', ['Assistant', '助手消息']],
  ['tool/result', ['Tool results', '工具结果']],
  ['other', ['Other', '其他']],
])
const size = (n) => Number.isSafeInteger(n) && n >= 0
export function create({ ctx }) {
  return async ({ agent }) => {
    const unavailable = () =>
      report(
        ['Context estimate unavailable', '上下文估算不可用'],
        [
          [
            'Check the active session and the DSH token meter.',
            '请核对当前会话与宿主 tokenMeter 服务。',
          ],
        ],
      )
    let sample
    try {
      sample = ctx.get('tokenMeter')?.measure(agent.session)
    } catch {
      return unavailable()
    }
    if (!size(sample?.totalTokens) || !size(sample.surfaceTokens) || !Array.isArray(sample.nodes))
      return unavailable()
    const buckets = new Map()
    let sum = 0
    for (const node of sample.nodes) {
      if (!size(node?.tokens) || !size(node.seq)) return unavailable()
      let type
      try {
        type = agent.session.eventAt(node.seq)?.type
      } catch {
        /* unclassified */
      }
      if (!groups.has(type)) type = 'other'
      const bucket = buckets.get(type) || { count: 0, tokens: 0 }
      bucket.count++
      bucket.tokens += node.tokens
      sum += node.tokens
      buckets.set(type, bucket)
    }
    if (sum !== sample.surfaceTokens || sum > sample.totalTokens)
      return report([
        'Measurement mismatch · retry after this turn.',
        '计量数据不一致，请在本轮结束后再试。',
      ])
    if (!sample.totalTokens)
      return report(
        ['No measured context yet', '当前尚无可计量上下文'],
        [['Refresh after the first message or tool result.', '请在产生消息或工具结果后刷新。']],
      )
    const rows = [...buckets.entries()]
      .sort((a, b) => b[1].tokens - a[1].tokens)
      .map(([type, b]) => {
        const [en, zh] = groups.get(type)
        const share = ' · ' + ((100 * b.tokens) / sample.totalTokens).toFixed(1) + '%'
        return [
          en + ' · ' + b.tokens + ' · ' + quantity(b.count, 'node') + share,
          zh + ' · ' + b.tokens + ' · ' + b.count + ' 项' + share,
        ]
      })
    const rest = sample.totalTokens - sum
    rows.push([
      'Unassigned · ' + rest + ' (envelope or baseline difference)',
      '未归类 · ' + rest + '（请求外层或基线差额）',
    ])
    rows.push([
      'Current context estimate only. This is not a bill.',
      '仅估算当前上下文，不代表实际费用。',
    ])
    return report(
      [
        'Estimated pressure · ' + quantity(sample.totalTokens, 'token'),
        '上下文估算 · ' + sample.totalTokens + ' tokens',
      ],
      rows,
    )
  }
}

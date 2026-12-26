import { segments, report, problem } from './kit.js'
const positive = (n) => Number.isSafeInteger(n) && n > 0
const matches = (o, route) =>
  route?.model && route.provider && o?.provider === route.provider && o?.model === route.model
export function create({ ctx }) {
  return async ({ arg, agent }) => {
    const fields = segments(arg, 3)
    if (fields.some((x) => !/^[1-9]\d{0,8}$/u.test(x)))
      problem(
        'Enter token counts as positive integers, target first.',
        '请输入正整数 token 数，先填目标长度。',
      )
    const [goal, windowInput, capInput] = fields.map(Number)
    const session = agent.session
    let window = windowInput,
      cap = capInput,
      measured
    try {
      const route = agent.model.current()
      const context = session.requestContext?.(),
        last = session.requestHeader?.()?.config
      if (window === undefined && matches(context, route)) window = context.contextWindow
      if (cap === undefined && matches(last, route)) cap = last.maxTokens
    } catch {
      /* manual parameters are sufficient */
    }
    try {
      measured = ctx.get('tokenMeter')?.measure(session)?.totalTokens
    } catch {
      /* no safe fallback */
    }
    if (!positive(window))
      return report([
        'Context window unavailable. Enter target | window | output cap.',
        '缺少上下文窗口，请输入目标 | 窗口 | 输出上限。',
      ])
    if (!Number.isSafeInteger(measured) || measured < 0)
      return report([
        'Context estimate unavailable. Open a measured session.',
        '无法估算占用，请使用可计量的会话。',
      ])
    const known = positive(cap),
      left = Math.max(0, window - measured)
    const rows = [
      [
        'Target ' + goal + ' · estimated input ' + measured,
        '目标 ' + goal + ' · 估算输入 ' + measured,
      ],
      [
        'Window ' + window + ' · ' + (windowInput ? 'manual' : 'last matching route'),
        '上下文窗口 ' + window + ' · ' + (windowInput ? '手填' : '最近同路由记录'),
      ],
      known
        ? [
            'Output cap ' + cap + ' · ' + (capInput ? 'manual' : 'last matching request'),
            '输出上限 ' + cap + ' · ' + (capInput ? '手填' : '最近同路由请求'),
          ]
        : [
            'Unknown output cap. Supply it to check both limits.',
            '输出上限未知，可手填以同时检查两种限制。',
          ],
    ]
    const gap = Math.max(0, measured + goal - window)
    if (gap)
      rows.push([
        'Free ' + gap + ' input tokens to meet the window target.',
        '要满足窗口要求，需腾出 ' + gap + ' 个输入 token。',
      ])
    if (known && goal > cap)
      rows.push([
        'Output cap short by ' + (goal - cap) + '. Shorten the target or split the work.',
        '输出上限还差 ' + (goal - cap) + '，请缩短目标或分次输出。',
      ])
    rows.push([
      'An estimate only. Future tools and reasoning can also use this space.',
      '仅作估算。后续工具和推理也可能占用空间。',
    ])
    if (!known)
      return report(
        ['Window space only · ' + left + ' tokens', '仅按窗口估计 · 剩余 ' + left + ' tokens'],
        rows,
      )
    const available = Math.min(left, cap)
    return report(
      [
        available +
          ' tokens available · ' +
          (available >= goal ? 'fits estimate' : 'target exceeds estimate'),
        '估计可用 ' + available + ' tokens · ' + (available >= goal ? '目标可容纳' : '超出估算余量'),
      ],
      rows,
    )
  }
}

import { quantity, report, problem } from './kit.js'
export function create({ ctx }) {
  return async ({ arg, agent }) => {
    if (!/^[\p{L}\p{N}_.-]{1,180}$/u.test(arg))
      problem('Enter one exact tool name without arguments.', '只输入一个工具名，不含参数。')
    let names
    try {
      names = ctx.tools.getAll(agent).map((t) => t.name)
    } catch {
      return report([
        'Tool catalog unavailable · reopen the session.',
        '工具目录暂不可用，请重新打开会话。',
      ])
    }
    const count = names.filter((x) => x === arg).length
    const program = names.includes('run_code')
    const context = [
      [
        'Name · ' + arg + '   /   ' + quantity(names.length, 'entry', 'entries') + ' in this session',
        '名称 · ' + arg + '   /   本会话 ' + names.length + ' 个入口',
      ],
    ]
    if (count > 1)
      return report(
        ['Ambiguous entry · check for duplicate registrations', '入口重名 · 请核对重复注册'],
        context,
      )
    if (count === 1) {
      if (arg === 'run_code')
        return report(
          ['Program entry available', '程序化入口可见'],
          [
            ...context,
            ['Check the active SDK for callable tools.', '具体可调用的工具请查看生效中的 SDK。'],
          ],
        )
      return report(
        ['Native entry available', '原生入口可见'],
        [
          ...context,
          [
            'Execution still depends on permissions. No call was made.',
            '是否可执行仍取决于权限。未试调用。',
          ],
        ],
      )
    }
    if (program)
      return report(
        ['Not a direct entry · run_code available', '没有直接入口 · 可见 run_code'],
        [
          ...context,
          [
            'Check the active SDK for this binding. Its availability has not been verified.',
            '请在当前 SDK 中核对该绑定，本次未确认其可用性。',
          ],
        ],
      )
    const similar = names.find((s) => typeof s === 'string' && s.toLowerCase() === arg.toLowerCase())
    return report(
      ['Tool not visible in this session', '本会话中工具不可见'],
      [
        ...context,
        similar
          ? ['Check capitalization · ' + similar, '请核对大小写 · ' + similar]
          : [
              'Check the tool name, enabled plugins and agent preset.',
              '请核对工具名、插件启用状态和 Agent 预设。',
            ],
      ],
    )
  }
}

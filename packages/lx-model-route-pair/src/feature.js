import { report } from './kit.js'

function safe(value) {
  if (
    !/^[a-z\d_.-]{1,64}(?:\/[a-z\d_.-]{1,64})?$/iu.test(value) ||
    /^(?:sk[-_]|key[-_]|token[-_]|ghp_|bearer|eyj)|[a-z\d]{32}/iu.test(value)
  )
    return ['[hidden]', '[已隐藏]']
  return [value, value]
}
export function create({ ctx }) {
  return async ({ agent }) => {
    const missing = () =>
      report(
        ['Model route unavailable', '模型路由暂不可用'],
        [['Check the session model and default settings.', '请核对会话模型与默认设置。']],
      )
    let current, base
    try {
      current = agent.model.current()
      base = ctx.agentDefaultModel.currentSelection()
    } catch {
      return missing()
    }
    if (
      ![current?.provider, current?.model, base?.provider, base?.model].every(
        (v) => typeof v === 'string' && v.trim(),
      )
    )
      return missing()
    const provider = current.provider !== base.provider
    const model = current.model !== base.model
    const title =
      provider && model
        ? ['Provider and model differ', '提供方与模型均有差异']
        : provider
          ? ['Provider differs', '提供方不同']
          : model
            ? ['Model differs', '模型不同']
            : ['Routes match', '模型路由一致']
    const row = (labels, r) =>
      labels.map((s, i) => s + ' · ' + safe(r.provider)[i] + '  /  ' + safe(r.model)[i])
    return report(title, [
      row(['Session', '当前会话'], current),
      row(['Default', '默认设置'], base),
      [
        'Compared provider / model identifiers only. No request was sent.',
        '仅比对提供方和模型名。未向服务端发送请求。',
      ],
    ])
  }
}

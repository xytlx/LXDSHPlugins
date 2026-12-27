import { clean, report } from './kit.js'
import { catalog } from './skill-catalog.js'
import { practice } from './practice.js'
export const create = practice(
  [
    [
      'Compare total description bytes with bytes visible to the model. Keep user-only items separate.',
      '对比描述总字节与模型可见字节，把仅用户可见的条目分开。',
    ],
    [
      'Review provider totals and the largest visible descriptions. Do not infer a token cost from bytes.',
      '按提供方复核总量与较长的可见描述，不从字节数推断词元费用。',
    ],
    [
      'Suggest shorter routing text only for entries the user owns. Preserve triggers, exclusions and invocation policy.',
      '仅对用户自有条目提出精简建议，保留触发条件、排除条件和调用权限。',
    ],
  ],
  ({ ctx }) =>
    async ({ agent, signal }) => {
      const entries = await catalog(ctx, agent, signal)
      const providers = new Map(),
        items = []
      let total = 0,
        model = 0,
        both = 0,
        user = 0,
        only = 0,
        hidden = 0,
        unknown = 0
      for (const item of entries) {
        const bytes = Buffer.byteLength(
          typeof item.description === 'string' ? item.description : '',
        )
        const policy = item.invocation ?? {},
          m = policy.modelInvocable,
          u = policy.userInvocable
        const key = typeof item.provider === 'string' && item.provider ? item.provider : '?'
        const bucket = providers.get(key) ?? { count: 0, bytes: 0, model: 0 }
        bucket.count++
        bucket.bytes += bytes
        total += bytes
        if (m === true) {
          bucket.model += bytes
          model += bytes
          items.push({ name: item.name, bytes })
        }
        if (typeof u !== 'boolean' || typeof m !== 'boolean') unknown++
        else if (m && u) both++
        else if (u) user++
        else if (m) only++
        else hidden++
        providers.set(key, bucket)
      }
      const rows = [
        [
          'Both ' +
            both +
            ' · user only ' +
            user +
            ' · model only ' +
            only +
            ' · hidden ' +
            hidden +
            ' · unknown ' +
            unknown,
          '两者 ' +
            both +
            ' · 仅用户 ' +
            user +
            ' · 仅模型 ' +
            only +
            ' · 不可见 ' +
            hidden +
            ' · 未知 ' +
            unknown,
        ],
      ]
      for (const [key, v] of [...providers].sort((a, b) => b[1].bytes - a[1].bytes).slice(0, 30)) {
        const label = clean(key) + ' × ' + v.count + ' · ' + v.bytes + ' B'
        rows.push([label + ' · model ' + v.model + ' B', label + ' · 模型 ' + v.model + ' B'])
      }
      if (providers.size > 30) rows.push(['Top 30 providers shown.', '仅显示前 30 个提供方。'])
      for (const { name, bytes } of items.sort((a, b) => b.bytes - a.bytes).slice(0, 8))
        rows.push([
          'Model · ' + name + ' · ' + bytes + ' B',
          '模型 · ' + name + ' · ' + bytes + ' B',
        ])
      return report(
        [
          entries.length + ' skills · ' + total + ' B · model ' + model + ' B',
          entries.length + ' 个技能 · ' + total + ' B · 模型 ' + model + ' B',
        ],
        rows,
      )
    },
)

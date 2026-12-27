import { clean, expect, limited, MiB, parts } from './limits.js'
import { table } from './tabular.js'
import { practice } from './practice.js'
function frequencies(items) {
  const map = new Map()
  for (const { id } of items) {
    expect(
      id.trim() === id && !!id && id.length <= 128,
      'Supply a short nonblank ID for every row.',
      '请为每一条记录填写简短的非空编号。',
    )
    map.set(id, (map.get(id) || 0) + 1)
  }
  return map
}
export const create = practice(
  [
    [
      'Build a trace table from requirement ID to case ID, outcome and missing evidence. Do not collapse duplicate IDs.',
      '从需求编号追溯到用例编号、结果和缺失证据。不得合并重复编号。',
    ],
    [
      'Separate failing evidence from skipped or untested items. Ask for owner confirmation on unknown requirements.',
      '区分执行失败、跳过和未测，对未知需求标记待负责人确认。',
    ],
    [
      'Order the follow-up by failed, ambiguous and missing cases. State the acceptance limit and what a retest must prove.',
      '按失败、歧义、缺失安排复核，说明验收边界和回归需要证明的内容。',
    ],
  ],
  () =>
    async ({ files, arg }) => {
      const [a, b] = parts(arg, 2)
      const specs = (await table(files, a, MiB, ['id'])).objects(),
        cases = (await table(files, b, MiB, ['id', 'requirement', 'status'])).objects()
      expect(specs.length > 0, 'Supply at least one requirement.', '需要至少一条需求。')
      const spec = frequencies(specs),
        ids = frequencies(cases),
        byId = new Map(),
        issues = [],
        passed = []
      for (const [id, n] of ids)
        if (n > 1)
          issues.push([clean(id) + ' · duplicate case × ' + n, clean(id) + ' · 重复用例 × ' + n])
      for (const { id, requirement: k, status } of cases) {
        expect(
          ['pass', 'skip', 'fail'].includes(status) && k.trim() && k.trim() === k,
          'Check requirement and status fields. Use pass, fail or skip.',
          '请检查需求和状态列，使用 pass、fail 或 skip。',
        )
        if (!spec.has(k)) {
          issues.push([
            clean(k) + ' · unknown requirement · ' + clean(id),
            clean(k) + ' · 未知需求 · ' + clean(id),
          ])
          continue
        }
        if (spec.get(k) > 1 || ids.get(id) > 1) continue
        const group = byId.get(k) ?? []
        group.push({ id, status })
        byId.set(k, group)
      }
      for (const [k, n] of spec) {
        const label = clean(k) + ' · ',
          group = byId.get(k) ?? []
        if (n > 1) issues.push([label + 'duplicate requirement × ' + n, label + '重复需求 × ' + n])
        else if (!group.length)
          issues.push([label + 'no case with a unique ID', label + '无唯一编号的用例'])
        else {
          const failed = group.filter((x) => x.status === 'fail'),
            skipped = group.filter((x) => x.status === 'skip')
          const sample = (g) =>
            g
              .slice(0, 3)
              .map((x) => clean(x.id))
              .join(', ') + (g.length > 3 ? ' …' : '')
          if (failed.length)
            issues.push([label + 'failed · ' + sample(failed), label + '失败 · ' + sample(failed)])
          if (skipped.length)
            issues.push([
              label + 'skipped · ' + sample(skipped),
              label + '跳过 · ' + sample(skipped),
            ])
          if (!failed.length && !skipped.length)
            passed.push([label + 'passed · ' + sample(group), label + '通过 · ' + sample(group)])
        }
      }
      return limited(
        [
          'Covered ' + passed.length + '/' + spec.size + ' · ' + issues.length + ' findings',
          '已覆盖 ' + passed.length + '/' + spec.size + ' · ' + issues.length + ' 项需复核',
        ],
        [...issues, ...passed],
      )
    },
)

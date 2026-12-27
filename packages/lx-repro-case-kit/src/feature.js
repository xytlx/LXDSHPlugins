import { clean, expect, limited, MiB, parts, smaller } from './limits.js'
import { table } from './tabular.js'
import { practice } from './practice.js'
export const create = practice(
  [
    [
      'State observed and expected behavior. Record version, environment, steps and a redacted outcome for each trial.',
      '写清观察结果与预期。逐次记录版本、环境、步骤和已脱敏的结果。',
    ],
    [
      'Repeat unstable baselines first. For stable differences change exactly one condition and record both directions.',
      '优先重复不稳定的基线。对稳定差异只改一个条件，并记录正反两次验证。',
    ],
    [
      'Return a minimal reproduction memo with matched row IDs, uncertainties and the next discriminating trial. Do not label a clue as a root cause.',
      '给出最小复现说明，包含可配对的记录号、不确定性和下次验证条件。不得把线索写成根因。',
    ],
  ],
  () =>
    async ({ files, arg }) => {
      const { keys, rows } = await table(files, parts(arg, 1)[0], MiB / 2, ['result'])
      const index = keys.indexOf('result'),
        groups = new Map()
      expect(
        rows.length >= 2 && rows.length <= 400 && keys.length > 1 && keys.length <= 13,
        'Use 2–400 trials with 1–12 conditions.',
        '请提供 2 至 400 次试验和 1 至 12 个条件。',
      )
      for (const [i, row] of rows.entries()) {
        const outcome = row[index]
        expect(
          ['pass', 'fail'].includes(outcome) && row.every((x) => x.trim()),
          'Use pass or fail and fill all conditions.',
          '请填写全部条件，结果仅用 pass 或 fail。',
        )
        if (row.some((x) => x.length > 512)) smaller()
        const values = row.slice()
        values[index] = null
        const key = JSON.stringify(values)
        const record = groups.get(key) ?? { values, id: i + 2, pass: 0, fail: 0 }
        record[outcome]++
        groups.set(key, record)
      }
      const stable = [],
        out = []
      for (const v of groups.values()) {
        if (v.pass && v.fail)
          out.push([
            'Unstable from record ' + v.id + ' · pass ' + v.pass + ' · fail ' + v.fail,
            '不稳定，首条记录 ' + v.id + ' · 通过 ' + v.pass + ' · 失败 ' + v.fail,
          ])
        else stable.push(v)
      }
      const unstable = out.length
      let multi = 0,
        clues = 0
      for (const [i, l] of stable.entries()) {
        for (let j = i + 1; j < stable.length; j++) {
          const r = stable[j]
          if (!!l.pass === !!r.pass) continue
          const delta = keys.filter((_, k) => l.values[k] !== r.values[k])
          if (delta.length !== 1) {
            multi++
            continue
          }
          const pair = clean(delta[0]) + ' · ' + l.id + ' ↔ ' + r.id
          clues++
          if (out.length < 120) out.push(['One-factor clue · ' + pair, '单因素线索 · ' + pair])
        }
      }
      if (clues + unstable > out.length) out.push(['Additional clues omitted.', '部分线索未展示。'])
      return limited(
        [
          'Unstable ' + unstable + ' · one-factor ' + clues + ' · multi-factor ' + multi,
          '不稳定 ' + unstable + ' · 单因素线索 ' + clues + ' · 多因素 ' + multi,
        ],
        out,
      )
    },
)

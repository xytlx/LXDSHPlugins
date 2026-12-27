import { clean, expect, limited, MiB, parts, smaller } from './limits.js'
import { table } from './tabular.js'
import { practice } from './practice.js'
const fold = (s) => s.replace(/\s+/gu, ' ').trim()
export const create = practice(
  [
    [
      'Match the edition and line numbering first. Use only the source supplied by the user.',
      '先核对版本和行号起点，仅使用用户提供的原文。',
    ],
    [
      'Separate exact, whitespace-only, mismatch and out-of-range items. Check mismatches in the original before proposing edits.',
      '分列完全相符、仅空白不同、错引和越界。提出修改前须在原文核实。',
    ],
    [
      'Return citation IDs, locations and verification decisions. Avoid reproducing passages. A textual match never confirms licensing or meaning.',
      '只返回引文编号、位置和核验结论，避免复述段落。逐字相同不代表授权或语义判断。',
    ],
  ],
  () =>
    async ({ files, arg }) => {
      const [a, b] = parts(arg, 2)
      const source = (await files.text(a, 2 * MiB)).split(/\r\n?|\n/u)
      if (source.at(-1) === '') source.pop()
      const claims = (await table(files, b, MiB, ['id', 'start', 'end', 'quote'])).objects()
      expect(claims.length > 0 && claims.length <= 1000)
      const rows = [],
        seen = new Set()
      const status = [
        ['exact', '完全一致'],
        ['whitespace only', '仅空白不同'],
        ['mismatch', '错引'],
        ['out of range', '越界'],
      ]
      const tallies = [0, 0, 0, 0]
      let budget = 16 * MiB
      const offsets = [0]
      for (const line of source) offsets.push(offsets.at(-1) + line.length + 1)
      for (const { id, start, end, quote } of claims) {
        expect(
          id.trim() &&
            !seen.has(id) &&
            quote.trim() &&
            /^\d{1,9}$/u.test(start) &&
            /^\d{1,9}$/u.test(end),
          'Check IDs, quotes and numeric line numbers.',
          '请核对编号、引文与数字行号。',
        )
        seen.add(id)
        const first = Number(start),
          last = Number(end)
        let state = 3
        if (first >= 1 && first <= last && last <= source.length) {
          budget -= offsets[last] - offsets[first - 1]
          if (budget < 0) smaller()
          const original = source.slice(first - 1, last).join('\n'),
            item = quote.replace(/\r\n?/gu, '\n')
          state = original === item ? 0 : fold(original) === fold(item) ? 1 : 2
        }
        tallies[state]++
        rows.push(
          status[state].map((label) => clean(id) + ' · L' + start + '–' + end + ' · ' + label),
        )
      }
      const head = [0, 1].map((i) =>
        status.map((pair, j) => pair[i] + ' ' + tallies[j]).join(' · '),
      )
      return limited(head, rows)
    },
)

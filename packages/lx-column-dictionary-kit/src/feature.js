import { clean, expect, json, limited, MiB, parts, record, withData } from './limits.js'
import { table } from './tabular.js'
import { practice } from './practice.js'
const kinds = ['text', 'boolean', 'integer', 'identifier', 'number']
function type(x) {
  if (/^(true|false)$/iu.test(x)) return 'boolean'
  if (/^0\d+$/u.test(x)) return 'identifier'
  if (/^-?(0|[1-9]\d*)$/u.test(x)) return 'integer'
  if (/^-?(0|[1-9]\d*)(\.\d+)?([eE][+-]?\d+)?$/u.test(x)) return 'number'
  return 'text'
}
function schema(name, values) {
  const filled = values.filter((x) => x !== '')
  const types = new Set(filled.map(type))
  let kind = 'text'
  if (types.size === 1) kind = [...types][0]
  if (types.size === 2 && types.has('number') && types.has('integer')) kind = 'number'
  if (types.has('identifier') && filled.every((s) => /^\d+$/u.test(s))) kind = 'identifier'
  const col = { name, kind, nullable: filled.length !== values.length }
  if (kind === 'identifier' && filled.every((x) => x.length === filled[0].length))
    col.width = filled[0].length
  return col
}
function valid(col) {
  return (
    record(col) &&
    typeof col.name === 'string' &&
    col.name.trim() &&
    col.name.length <= 256 &&
    kinds.includes(col.kind) &&
    typeof col.nullable === 'boolean' &&
    (col.width === undefined ||
      (col.kind === 'identifier' && Number.isSafeInteger(col.width) && col.width > 0))
  )
}
const descriptions = {
  text: '文本',
  boolean: '布尔值',
  integer: '整数',
  identifier: '数字标识',
  number: '数值',
}
export const create = practice(
  [
    [
      'Draft a column contract and ask the owner to confirm leading zeroes, types, widths and nullable fields. Keep identifiers as strings.',
      '拟订字段规范，请数据负责人确认前导零、类型、宽度及可空性。标识按字符串保留。',
    ],
    [
      'Compare the next batch with the approved dictionary. Separate structural changes from exceptional values.',
      '使用已确认的字典复核下一批数据，将结构变化和值例外分开。',
    ],
    [
      'Return record numbers and column names only. Propose corrections without silently coercing data or replacing the original.',
      '只列记录号和列名，提出修正建议，不能隐式转换数据或替换原稿。',
    ],
  ],
  () =>
    async ({ files, arg }) => {
      const [path, rules] = parts(arg, 1, 2)
      const { keys, rows } = await table(files, path, 2 * MiB)
      expect(
        keys.length <= 100 && rows.length > 0,
        'Use up to 100 columns and at least one data record.',
        '请提供不超过 100 列且至少一条数据的表格。',
      )
      if (!rules) {
        const columns = keys.map((name, i) =>
          schema(
            name,
            rows.map((row) => row[i]),
          ),
        )
        return withData(
          [
            columns.length + ' draft columns · ' + rows.length + ' records',
            columns.length + ' 列字典草稿 · ' + rows.length + ' 条记录',
          ],
          [
            [
              'Review inferred types and blank values before reusing.',
              '使用前请核对推断类型与空值约束。',
            ],
          ],
          JSON.stringify({ version: 1, columns }, null, 2),
        )
      }
      const d = json(await files.text(rules, MiB / 4))
      expect(
        d?.version === 1 &&
          Array.isArray(d.columns) &&
          d.columns.length > 0 &&
          d.columns.length <= 100 &&
          d.columns.every(valid) &&
          new Set(d.columns.map((c) => c.name)).size === d.columns.length,
        'Use a valid version 1 dictionary with unique columns.',
        '请提供有效且列名唯一的第 1 版字典。',
      )
      const issues = []
      let count = 0
      function add(en, zh) {
        count++
        if (issues.length < 60) issues.push([en, zh])
      }
      for (const key of keys)
        if (!d.columns.some((c) => c.name === key))
          add('New column · ' + clean(key), '新增列 · ' + clean(key))
      for (const c of d.columns) {
        const j = keys.indexOf(c.name),
          name = clean(c.name)
        if (j === -1) {
          add('Missing column · ' + name, '缺列 · ' + name)
          continue
        }
        for (const [i, row] of rows.entries()) {
          const x = row[j],
            kind = type(x)
          const ok =
            x === ''
              ? c.nullable
              : c.kind === 'identifier'
                ? /^\d+$/u.test(x) && (!c.width || x.length === c.width)
                : c.kind === 'text' ||
                  kind === c.kind ||
                  (c.kind === 'number' && kind === 'integer')
          if (!ok) {
            const width = c.width ? ' × ' + c.width : ''
            add(
              name +
                ' · record ' +
                (i + 2) +
                ' · ' +
                (x === '' ? 'null not allowed' : 'expected ' + c.kind + width),
              name +
                ' · 记录 ' +
                (i + 2) +
                ' · ' +
                (x === '' ? '不可为空' : '应为' + descriptions[c.kind] + width),
            )
          }
        }
      }
      if (count > issues.length) issues.push(['First 60 entries shown.', '仅显示前 60 项。'])
      return limited(
        [
          count + ' violations · ' + rows.length + ' records',
          count + ' 处不符 · ' + rows.length + ' 条记录',
        ],
        issues,
        61,
      )
    },
)

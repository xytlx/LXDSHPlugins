import { clean, problem, report, segments } from './kit.js'
export { clean, problem, report }
export const MiB = 1_048_576
export const record = (x) => !!x && typeof x === 'object' && !Array.isArray(x)
export function expect(
  ok,
  en = 'Check the input format and try again.',
  zh = '请核对输入格式后重试。',
) {
  if (!ok) problem(en, zh)
}
export function parts(arg, min, max = min) {
  const fields = segments(arg, max)
  expect(
    fields.length >= min,
    'Expected at least ' + min + ' fields separated by |.',
    '请用 | 分隔至少 ' + min + ' 项。',
  )
  return fields
}
export function count(value, max, min = 1) {
  const n = Number(value)
  expect(
    /^[0-9]+$/u.test(value) && Number.isSafeInteger(n) && n >= min && n <= max,
    'Enter a whole number from ' + min + ' to ' + max + '.',
    '请输入 ' + min + ' 至 ' + max + ' 的整数。',
  )
  return n
}
export function smaller() {
  problem(
    'Use a smaller selection with fewer rows or shorter fields.',
    '请缩小范围，减少行数或缩短字段。',
  )
}
export function json(text) {
  try {
    return JSON.parse(text)
  } catch {
    problem('Check the JSON syntax.', '请检查 JSON 格式。')
  }
}
export const same = (s) => [s, s]
export function limited(head, rows, limit = 60) {
  return report(
    head,
    rows.length <= limit
      ? rows
      : [
          ...rows.slice(0, limit),
          [
            'Showing ' +
              limit +
              ' of ' +
              rows.length +
              ' entries. Narrow the input to see the rest.',
            '显示前 ' + limit + ' 项，共 ' + rows.length + ' 项。请缩小输入范围以查看余项。',
          ],
        ],
  )
}
// The client splits only at the first dedicated data heading. Report content is always plain text.
export function withData(head, rows, data) {
  if (!data || Buffer.byteLength(data) > 32768) smaller()
  return report(head, [...rows, ['— Copyable data —', '— 可复制数据 —'], same(data)])
}
export function pointer(key) {
  return String(key).replaceAll('~', '~0').replaceAll('/', '~1')
}

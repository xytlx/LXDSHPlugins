import { quantity, report, problem } from './kit.js'
const obj = (v) => v !== null && typeof v === 'object' && !Array.isArray(v)
const natural = (v) => Number.isSafeInteger(v) && v >= 0 && !Object.is(v, -0)
function header(v) {
  return (
    obj(v) &&
    v.type === 'session' &&
    typeof v.id === 'string' &&
    v.id.length > 0 &&
    natural(v.createdAt) &&
    typeof v.isSeeded === 'boolean' &&
    natural(v.delegationDepth) &&
    (!('cwd' in v) || (typeof v.cwd === 'string' && /^(?:\/|[A-Za-z]:[\\/]|\\\\)/u.test(v.cwd))) &&
    (!('parentSession' in v) || typeof v.parentSession === 'string')
  )
}
function envelope(v) {
  return (
    obj(v) &&
    typeof v.type === 'string' &&
    v.type.length > 0 &&
    v.type !== 'session' &&
    natural(v.seq) &&
    Number.isSafeInteger(v.time) &&
    Object.hasOwn(v, 'data') &&
    (!('ignorable' in v) || v.ignorable === true)
  )
}
export function create() {
  return async ({ arg, files }) => {
    if (!/\.jsonl$/iu.test(arg))
      problem('Choose an uncompressed .jsonl copy.', '请选择未压缩的 .jsonl 副本。')
    const src = await files.text(arg, 8388608)
    if (!src.length) problem('The copy is empty. Check the source.', '副本为空，请核对来源。')
    let pos = 0,
      i = 0,
      events = 0,
      issues = 0,
      expected = 0
    const rows = []
    while (pos < src.length) {
      if (++i > 100000)
        problem('Limit 100,000 lines. Use a shorter copy.', '上限 10 万行，请使用较短副本。')
      const to = src.indexOf('\n', pos),
        tail = to < 0
      const line = src.slice(pos, tail ? src.length : to)
      pos = tail ? src.length : to + 1
      const note = (en, zh) => {
        issues++
        if (rows.length < 15) rows.push(['Line ' + i + ' · ' + en, '第 ' + i + ' 行 · ' + zh])
      }
      let row
      try {
        row = JSON.parse(line)
      } catch {
        if (tail) note('Incomplete tail · invalid JSON', '文件断尾，JSON 不完整')
        else note('Invalid JSON', 'JSON 无效')
        continue
      }
      if (tail) note('Missing final LF · last row may be uncommitted', '缺少末尾 LF，最后一行可能未提交')
      if (i === 1) {
        if (!header(row)) note('Missing or malformed session header', '缺少会话头或字段无效')
        else if (row.version !== 4) {
          note('Unsupported header version · use a format 4 copy', '头版本不支持，请使用格式 4 的副本')
          break
        }
        continue
      }
      if (!envelope(row)) {
        note('Invalid event envelope', '事件外层结构不正确')
        continue
      }
      if (row.seq !== expected)
        note(
          'Sequence expected ' + expected + ', got ' + row.seq,
          '序号应为 ' + expected + '，实际为 ' + row.seq,
        )
      expected = row.seq + 1
      events++
    }
    if (issues > rows.length) rows.push(['First 15 issues shown.', '仅列出前 15 项异常。'])
    rows.push([
      'Structure only. No message text or recovery attempts.',
      '仅检查结构，未显示消息正文或执行恢复。',
    ])
    return report(
      [
        quantity(events, 'event') + ' · ' + quantity(issues, 'issue'),
        events + ' 个事件 · ' + issues + ' 处异常',
      ],
      rows,
    )
  }
}

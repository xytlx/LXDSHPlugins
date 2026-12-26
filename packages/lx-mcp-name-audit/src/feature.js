import { createHash } from 'node:crypto'
import { quantity, report, problem } from './kit.js'

const shape = () =>
  problem(
    'Use a names-only JSON array, e.g. [{"server":"demo","tools":["read"]}].',
    '请提供只含名称的 JSON 数组，例如 [{"server":"demo","tools":["read"]}]。',
  )
function publicName(server, tool) {
  const joined = ['mcp', server, tool].join('__')
  if (/^[A-Za-z0-9_-]{1,64}$/u.test(joined)) return { value: joined, modified: false }
  const digest = createHash('sha256').update(server).update('\0').update(tool).digest('hex')
  const safe = joined.slice(0, 51).replace(/[^A-Za-z0-9_-]/g, '_')
  return { value: safe + '_' + digest.slice(0, 12), modified: true }
}
export function create() {
  return async ({ arg, files }) => {
    const raw = await files.text(arg, 524288)
    let data
    try {
      data = JSON.parse(raw)
    } catch {
      shape()
    }
    if (!Array.isArray(data) || !data.length || data.length > 200) shape()
    const names = new Map(),
      aliases = [],
      invalid = [],
      servers = new Map()
    let count = 0
    for (const [idx, row] of data.entries()) {
      if (
        !row ||
        typeof row !== 'object' ||
        Array.isArray(row) ||
        Object.keys(row).length !== 2 ||
        typeof row.server !== 'string' ||
        !Array.isArray(row.tools) ||
        !row.tools.length
      )
        shape()
      count += row.tools.length
      if (count > 2000) problem('Use at most 2,000 tool names.', '最多检查 2000 个工具名。')
      if (!/^[a-zA-Z0-9_-]{1,32}$/u.test(row.server)) {
        invalid.push(['Invalid server name · row ' + (idx + 1), '服务名无效 · 第 ' + (idx + 1) + ' 项'])
        continue
      }
      if (servers.has(row.server))
        invalid.push([
          'Repeated server · rows ' + servers.get(row.server) + ' and ' + (idx + 1),
          '服务名重复 · 第 ' + servers.get(row.server) + ' 和 ' + (idx + 1) + ' 项',
        ])
      else servers.set(row.server, idx + 1)
      for (const [j, tool] of row.tools.entries()) {
        if (
          typeof tool !== 'string' ||
          !tool.trim() ||
          tool.length > 512 ||
          /[\x00-\x1f\x7f]/u.test(tool) ||
          !tool.isWellFormed()
        )
          shape()
        const ref = idx + 1 + '.' + (j + 1)
        const { value, modified } = publicName(row.server, tool)
        if (!names.has(value)) names.set(value, [])
        names.get(value).push(ref)
        if (modified) aliases.push([ref + ' → ' + value, ref + ' → ' + value])
      }
    }
    const collisions = []
    for (const [id, refs] of names)
      if (refs.length > 1) {
        const list = refs.slice(0, 10).join(', ') + (refs.length > 10 ? ' …' : '')
        collisions.push([id + ' · sources ' + list, id + ' · 来源 ' + list])
      }
    const lines = [...collisions, ...invalid, ...aliases]
    const rows = lines.slice(0, 15)
    if (lines.length > 15) rows.push(['Only the first 15 findings are shown.', '仅显示前 15 项。'])
    rows.push([
      'Source numbers use server.tool positions, starting at 1.',
      '编号为服务序号.工具序号，从 1 开始。',
    ])
    const n = collisions.length
    return report(
      [
        quantity(count, 'tool') +
          ' · ' +
          n +
          ' collision' +
          (n === 1 ? '' : 's') +
          ' · ' +
          aliases.length +
          ' normalized · ' +
          quantity(invalid.length, 'invalid row'),
        count +
          ' 个工具 · ' +
          n +
          ' 处重名 · ' +
          aliases.length +
          ' 项规范化 · ' +
          invalid.length +
          ' 个异常服务',
      ],
      rows,
    )
  }
}

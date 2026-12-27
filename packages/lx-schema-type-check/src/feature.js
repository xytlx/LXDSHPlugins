import { clean, expect, json, limited, MiB, parts, pointer, record, smaller } from './limits.js'
const words = new Set(
  'type oneOf properties required additionalProperties items const enum description title default examples'.split(
    ' ',
  ),
)
const valid = (t, x) =>
  t === 'null'
    ? x === null
    : t === 'integer'
      ? Number.isInteger(x)
      : t === 'number'
        ? Number.isFinite(x)
        : typeof x === t
export function create() {
  return async ({ files, arg }) => {
    const input = json(await files.text(parts(arg, 1)[0], 2 * MiB))
    const tools = Array.isArray(input) ? input : (input?.tools ?? input?.result?.tools)
    expect(
      Array.isArray(tools) && tools.length > 0 && tools.length <= 500,
      'Provide 1–500 entries containing name and inputSchema.',
      '请提供 1 至 500 个含 name 与 inputSchema 的工具。',
    )
    const rows = [],
      names = new Set()
    let affected = 0,
      budget = 50000
    for (const tool of tools) {
      expect(typeof tool?.name === 'string' && tool.name.trim() && tool.name.length <= 256)
      const start = rows.length
      function flag(path, en = 'unsupported or malformed keyword', zh = '不支持或格式不符的字段') {
        if (rows.length > 5000) smaller()
        const label = clean(tool.name) + ' · ' + clean(path, 210) + ' · '
        rows.push([label + en, label + zh])
      }
      if (names.has(tool.name)) flag('/name', 'duplicate tool name', '工具重名')
      names.add(tool.name)
      function scan(node, path, depth) {
        if (--budget < 0 || depth > 48 || path.length > 2048) smaller()
        if (!record(node)) return flag(path, 'expected a schema object', '需要规范对象')
        const t = node.type,
          has = (k) => Object.hasOwn(node, k)
        for (const k of Object.keys(node))
          if (
            !words.has(k) ||
            (['title', 'description'].includes(k) && typeof node[k] !== 'string')
          )
            flag(path + '/' + pointer(k))
        for (const k of [
          'properties',
          'required',
          'additionalProperties',
          'items',
          'enum',
          'const',
        ]) {
          if (!has(k)) continue
          const ok =
            k === 'items'
              ? t === 'array'
              : ['enum', 'const'].includes(k)
                ? ['string', 'number', 'integer', 'boolean', 'null'].includes(t)
                : t === 'object'
          if (!ok) flag(path + '/' + k)
        }
        if (has('oneOf')) {
          if (has('type') || !Array.isArray(node.oneOf) || node.oneOf.length < 2)
            flag(path + '/oneOf')
          else node.oneOf.forEach((x, i) => scan(x, path + '/oneOf/' + i, depth + 1))
        } else if (
          !['object', 'array', 'integer', 'number', 'string', 'boolean', 'null'].includes(t)
        )
          flag(
            path + '/type',
            'type missing or unsupported, possible unknown projection',
            '类型缺失或不支持，可能降级为未知类型',
          )
        if (t === 'object') {
          if (has('properties')) {
            if (!record(node.properties)) flag(path + '/properties')
            else
              for (const [k, v] of Object.entries(node.properties))
                scan(v, path + '/properties/' + pointer(k), depth + 1)
          }
          if (
            has('required') &&
            (!Array.isArray(node.required) ||
              node.required.some(
                (k) => typeof k !== 'string' || !Object.hasOwn(node.properties ?? {}, k),
              ) ||
              new Set(node.required).size !== node.required.length)
          )
            flag(path + '/required', 'check required names', '核对必填字段名')
          if (has('additionalProperties') && typeof node.additionalProperties !== 'boolean')
            flag(path + '/additionalProperties')
        } else if (t === 'array' && has('items')) scan(node.items, path + '/items', depth + 1)
        else if (t !== 'array') {
          if (
            has('enum') &&
            (!Array.isArray(node.enum) || !node.enum.length || node.enum.some((x) => !valid(t, x)))
          )
            flag(path + '/enum')
          if (
            has('const') &&
            (!valid(t, node.const) || (Array.isArray(node.enum) && !node.enum.includes(node.const)))
          )
            flag(path + '/const')
        }
      }
      scan(tool.inputSchema, '/inputSchema', 0)
      if (rows.length > start) affected++
    }
    const tally = affected + '/' + tools.length
    return limited(
      [
        tally + ' tools need review · ' + rows.length + ' flags',
        tally + ' 个工具需复核 · ' + rows.length + ' 项提示',
      ],
      rows,
    )
  }
}

import { clean, expect, limited, MiB, parts, pointer, record, smaller } from './limits.js'
function collect(text) {
  let group
  try {
    const v = JSON.parse(text)
    group = Array.isArray(v) ? v : [v]
  } catch {
    try {
      group = text
        .split(/\r?\n/u)
        .filter((x) => x.trim())
        .map((x) => JSON.parse(x))
    } catch {
      expect(false, 'Use JSON records or JSON Lines.', '请提供 JSON 对象或 JSONL。')
    }
  }
  expect(
    group.length > 0 && group.length <= 20000 && group.every(record),
    'Use 1–20,000 object records.',
    '请提供 1 至 20,000 个对象。',
  )
  const fields = new Map()
  let budget = 250000,
    chars = 0
  function walk(x, path, i, depth) {
    if (--budget < 0 || depth > 48 || path.length > 1024 || fields.size > 30000) smaller()
    const t = Array.isArray(x) ? 'array' : x === null ? 'null' : typeof x
    if (path) {
      const row = fields.get(path) ?? {
        types: new Set(),
        hits: 0,
        last: -1,
        nulls: 0,
        lastNull: -1,
      }
      if (!fields.has(path) && (chars += path.length) > 2000000) smaller()
      if (row.last !== i) {
        row.hits++
        row.last = i
      }
      if (x === null && row.lastNull !== i) {
        row.nulls++
        row.lastNull = i
      }
      row.types.add(t)
      fields.set(path, row)
    }
    if (t === 'object')
      for (const [k, v] of Object.entries(x))
        walk(v, path + '/' + pointer(k).replaceAll('*', '~2'), i, depth + 1)
    if (t === 'array') for (const v of x) walk(v, path + '/*', i, depth + 1)
  }
  group.forEach((x, i) => walk(x, '', i, 0))
  return { fields, n: group.length }
}
export function create() {
  return async ({ files, arg }) => {
    const [a, b] = parts(arg, 2),
      old = collect(await files.text(a, 2 * MiB)),
      now = collect(await files.text(b, 2 * MiB))
    const rows = []
    const sig = (x) => (x ? [...x.types].sort().join('|') : '–')
    const fmt = (x, n) =>
      (x?.hits ?? 0) + '/' + n + ' ' + sig(x) + ' (null ' + (x?.nulls ?? 0) + ')'
    for (const key of new Set([...old.fields.keys(), ...now.fields.keys()])) {
      const u = old.fields.get(key),
        v = now.fields.get(key)
      if (
        u &&
        v &&
        sig(u) === sig(v) &&
        u.hits * now.n === v.hits * old.n &&
        u.nulls * now.n === v.nulls * old.n
      )
        continue
      const name = clean(key, 160) + ' · ' + fmt(u, old.n) + ' → ' + fmt(v, now.n)
      rows.push([
        (u ? (v ? 'Changed ' : 'Removed ') : 'Added ') + name,
        (u ? (v ? '变化 ' : '移除 ') : '新增 ') + name,
      ])
    }
    return limited(
      [
        rows.length + ' field changes · ' + old.n + ' → ' + now.n + ' records',
        rows.length + ' 个字段变化 · ' + old.n + ' → ' + now.n + ' 条记录',
      ],
      rows,
    )
  }
}

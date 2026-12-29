import p from './profile.js'
// Shared browser engine. No disk access, network access or evaluation of input.
export async function execute(solve, data, options = {}) {
  const rows = [],
    files = Object.create(null),
    counts = Object.create(null)
  const tr = (en, zh) => (options.zh ? zh : en)
  function need(
    value,
    en = 'Check the input against the example.',
    zh = '输入有误，请对照示例检查字段。',
  ) {
    if (!value) throw new Error(tr(en, zh))
  }
  function text(s) {
    need(typeof s === 'string' && s.trim() && s.length <= 2000000)
    return s
  }
  function list(a) {
    need(Array.isArray(a) && a.length <= 100000)
    return a
  }
  function path(s) {
    const p = text(s).replaceAll('\\', '/')
    need(
      p.length < 2048 &&
        !/[:\u0000-\u001f<>|"?*]/.test(p) &&
        p
          .split('/')
          .every((v) => v && !/[ .]$/.test(v) && !/^(con|aux|nul|prn|com\d|lpt\d)(\.|$)/i.test(v)),
      'Unsafe relative path.',
      '请使用安全的相对路径。',
    )
    return p
  }
  function row(code, label, info = '') {
    counts[code] = (counts[code] ?? 0) + 1
    rows.push([code, String(label), String(info)])
  }
  function file(name, x) {
    files[path(name)] = typeof x === 'string' ? x : JSON.stringify(x, null, 2)
  }
  const ok = (x) => x && typeof x === 'object' && !Array.isArray(x)
  const size = (x) => new TextEncoder().encode(x).length
  const extra = await solve(data, { row, need, list, text, tr, file, size, ok, path, options })
  return { rows, counts, files, ...extra }
}

export async function solve(d, h) {
  const { row, need, list, text, tr, file, size, ok, path } = h
  const canonical = (v) =>
    Array.isArray(v)
      ? v.map(canonical)
      : ok(v)
        ? Object.fromEntries(
            Object.keys(v)
              .sort()
              .map((k) => [k, canonical(v[k])]),
          )
        : v
  const eq = (a, b) => JSON.stringify(canonical(a)) === JSON.stringify(canonical(b))
  function indexed(x) {
    if (!Array.isArray(x)) {
      need(ok(x))
      return x
    }
    const m = Object.create(null)
    for (const v of x) {
      const id = text(v.id)
      need(!(id in m), 'Duplicate item ID.', '存在重复标识。')
      m[id] = v
    }
    return m
  }
  const b = indexed(d.base),
    m = indexed(d.mine),
    n = indexed(d.next),
    out = Object.create(null),
    conflicts = []
  for (const key of new Set([...Object.keys(n), ...Object.keys(m), ...Object.keys(b)])) {
    const val = (obj) => (Object.hasOwn(obj, key) ? obj[key] : undefined)
    const old = val(b),
      user = val(m),
      next = val(n)
    const cautious = (v) =>
      (ok(v) &&
        Object.keys(v).some(
          (k) =>
            /^(scripts?|commands?|exec|shell|hooks?|order|__proto__|constructor|prototype)$/i.test(
              k,
            ) || cautious(v[k]),
        )) ||
      (Array.isArray(v) && v.some(cautious))
    if (cautious({ [key]: [old, user, next] })) {
      conflicts.push({ key, old, user, next, manual: true })
      row('review', key, tr('Manual migration', '仅限人工迁移'))
      continue
    }
    const take = eq(user, old),
      conflict = !take && !eq(next, old) && !eq(user, next)
    const v = take ? next : user
    if (v !== undefined) out[key] = v
    if (conflict) conflicts.push({ key, old, user, next })
    row(
      conflict ? 'conflict' : v === undefined ? 'removed' : take ? 'upstream' : 'kept',
      key,
      conflict ? tr('Local draft kept', '保留本地草稿') : '',
    )
  }
  file('candidate.json', out)
  file('conflicts.json', conflicts)
}

export const run=(data,options)=>execute(solve,data,options)
export function create(){return async()=>{
  const [en,zh]=await Promise.all([run(p.sample),run(p.sample,{zh:true})])
  return {head:p.title,rows:en.rows.slice(0,12).map(([k],j)=>[en,zh].map((v,i)=>[p.states[k][i],...v.rows[j].slice(1)].join(' · ')))}
}}

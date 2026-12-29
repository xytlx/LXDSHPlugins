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
  const match = new Map(),
    assigned = []
  const key = (x) => JSON.stringify([text(x.base), x.path ?? '', text(x.patch)])
  for (const v of list(d.evidence)) {
    if (!v.path || !v.base || !v.patch || !v.session) continue
    const k = key(v)
    if (!match.has(k)) match.set(k, new Set())
    match.get(k).add(text(v.session))
  }
  const freq = new Map()
  for (const x of list(d.diff))
    if (x.path && x.base && x.patch) freq.set(key(x), (freq.get(key(x)) || 0) + 1)
  for (const x of d.diff) {
    const k = x.path && x.base && x.patch ? key(x) : '',
      hits = [...(match.get(k) || [])]
    const code = !hits.length
      ? 'unknown'
      : hits.length === 1 && freq.get(k) === 1
        ? 'assigned'
        : 'overlap'
    row(code, text(x.id), hits.join(' + ') || '—')
    if (code === 'assigned')
      assigned.push({ id: x.id, path: x.path, session: hits[0], base: x.base })
  }
  file('assigned.json', assigned)
  file(
    'review.json',
    Object.groupBy(assigned, (x) => x.session),
  )
}

export const run=(data,options)=>execute(solve,data,options)
export function create(){return async()=>{
  const [en,zh]=await Promise.all([run(p.sample),run(p.sample,{zh:true})])
  return {head:p.title,rows:en.rows.slice(0,12).map(([k],j)=>[en,zh].map((v,i)=>[p.states[k][i],...v.rows[j].slice(1)].join(' · ')))}
}}

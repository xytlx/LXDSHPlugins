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
  const target = new Map(),
    groups = new Map(),
    copy = []
  const fold = (p) => path(p).normalize('NFC').toLowerCase()
  need(ok(d.target))
  for (const [p, id] of Object.entries(d.target)) {
    const k = fold(p)
    need(!target.has(k))
    target.set(k, [path(p), text(id)])
  }
  for (const s of list(d.sources)) {
    need(ok(s.files))
    for (const [p, id] of Object.entries(s.files)) {
      const k = fold(p)
      if (!groups.has(k)) groups.set(k, [])
      groups.get(k).push({ root: text(s.root), path: path(p), digest: text(id) })
    }
  }
  for (const [k, group] of groups) {
    const f = group[0],
      t = target.get(k)
    const code =
      group.some((a) => f.path !== a.path) || (t && t[0] !== f.path)
        ? 'collision'
        : group.some((a) => a.digest !== f.digest) || (t && t[1] !== f.digest)
          ? 'conflict'
          : t || group.length > 1
            ? 'same'
            : 'copy'
    row(code, f.path, group.map((x) => x.root).join(' + '))
    if (code === 'copy') copy.push(f)
  }
  file('copy.json', copy)
  file('evidence.json', { sources: d.sources, target: d.target })
}

export const run=(data,options)=>execute(solve,data,options)
export function create(){return async()=>{
  const [en,zh]=await Promise.all([run(p.sample),run(p.sample,{zh:true})])
  return {head:p.title,rows:en.rows.slice(0,12).map(([k],j)=>[en,zh].map((v,i)=>[p.states[k][i],...v.rows[j].slice(1)].join(' · ')))}
}}

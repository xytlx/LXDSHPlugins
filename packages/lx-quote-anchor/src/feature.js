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
  const lines = (s) => s.replace(/\r\n?/g, '\n').split('\n')
  const before = lines(text(d.text)),
    after = lines(text(d.current))
  const { from, to } = d
  need([from, to].every(Number.isSafeInteger) && from >= 1 && to >= from && to <= before.length)
  const ref = path(d.path),
    needle = text(before.slice(from - 1, to).join('\n'))
  const source = '\n' + after.join('\n') + '\n',
    target = '\n' + needle + '\n'
  let n = 0,
    index = -1
  const hits = []
  for (let i = 0; i < after.length; i++) {
    if (after[i] === before[from - 1] && source.startsWith(target, n)) {
      index = i + 1
      hits.push(index)
      if (hits.length > 1000) break
    }
    n += after[i].length + 1
  }
  file('anchor.json', {
    path: ref,
    from,
    to,
    needle,
    left: before.slice(Math.max(0, from - 3), from - 1),
    right: before.slice(to, to + 2),
    hits,
  })
  if (d.choice != null) {
    need(hits.includes(d.choice))
    index = d.choice
    hits.splice(0, hits.length, index)
  }
  row(
    !hits.length ? 'missing' : hits.length > 1 ? 'ambiguous' : 'matched',
    ref,
    hits.join(', ') || '—',
  )
  if (hits.length === 1) {
    file(
      'citation.md',
      '@' +
        ref +
        ':' +
        index +
        '-' +
        (index + to - from) +
        '\n' +
        needle
          .split('\n')
          .map((v) => '> ' + v)
          .join('\n'),
    )
    return { start: index }
  }
}

export const run=(data,options)=>execute(solve,data,options)
export function create(){return async()=>{
  const [en,zh]=await Promise.all([run(p.sample),run(p.sample,{zh:true})])
  return {head:p.title,rows:en.rows.slice(0,12).map(([k],j)=>[en,zh].map((v,i)=>[p.states[k][i],...v.rows[j].slice(1)].join(' · ')))}
}}

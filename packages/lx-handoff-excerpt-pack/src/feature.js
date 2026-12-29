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
  need(Number.isInteger(d.budget) && d.budget >= 32 && d.budget <= 4000000)
  let part = '',
    n = 0
  const flush = () => {
    if (part) {
      file('handoff-' + String(++n).padStart(3, '0') + '.md', part)
      part = ''
    }
  }
  for (const item of list(d.items)) {
    if (item.selected === false) {
      row('removed', text(item.source), text(item.kind))
      continue
    }
    const label = text(item.source),
      kind = text(item.kind)
    const value = '[' + kind + ' · ' + label + '] ' + text(item.text) + '\n\n'
    if (size(part + value) > d.budget) flush()
    if (size(value) > d.budget) {
      let bytes = 0
      for (const c of value) {
        const b = size(c)
        if (bytes + b > d.budget) {
          flush()
          bytes = 0
        }
        part += c
        bytes += b
      }
    } else part += value
    row('included', label, kind + ' · ' + size(value) + ' B')
  }
  flush()
  need(n, 'Select at least one item.', '请至少选择一项。')
}

export const run=(data,options)=>execute(solve,data,options)
export function create(){return async()=>{
  const [en,zh]=await Promise.all([run(p.sample),run(p.sample,{zh:true})])
  return {head:p.title,rows:en.rows.slice(0,12).map(([k],j)=>[en,zh].map((v,i)=>[p.states[k][i],...v.rows[j].slice(1)].join(' · ')))}
}}

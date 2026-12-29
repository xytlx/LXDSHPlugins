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
  const assets = new Map(),
    links = [],
    byName = new Set()
  for (const item of list(d.assets)) {
    const key = text(item.sha256).toLowerCase()
    need(/^[0-9a-f]{64}$/.test(key))
    byName.add(item.name)
    if (!assets.has(key)) assets.set(key, path(item.name))
  }
  for (const ref of list(d.refs)) {
    const name = text(ref.name)
    const match = assets.get(String(ref.sha256).toLowerCase())
    const reason = match
      ? null
      : byName.has(name)
        ? tr('Name only, digest mismatch', '同名但摘要不符')
        : tr('No verified backup', '无匹配备份')
    row(match ? 'matched' : 'missing', name, match || reason)
    links.push({ name, copy: match || null, reason, position: ref.position ?? null })
  }
  file('links.json', links)
  file(
    'index.html',
    '<!doctype html><meta charset=utf-8><title>Recovered attachments</title><ol>' +
      links
        .map(({ name, copy }) => {
          const label = name.replaceAll('&', '&amp;').replaceAll('<', '&lt;')
          return (
            '<li>' +
            (copy
              ? '<a download rel="noreferrer" href="./assets/' +
                copy.split('/').map(encodeURIComponent).join('/') +
                '">' +
                label +
                '</a>'
              : label + ' — ' + tr('Missing', '缺失')) +
            '</li>'
          )
        })
        .join('') +
      '</ol>',
  )
  return { matches: [...new Set(links.map((x) => x.copy).filter(Boolean))] }
}

export const run=(data,options)=>execute(solve,data,options)
export function create(){return async()=>{
  const [en,zh]=await Promise.all([run(p.sample),run(p.sample,{zh:true})])
  return {head:p.title,rows:en.rows.slice(0,12).map(([k],j)=>[en,zh].map((v,i)=>[p.states[k][i],...v.rows[j].slice(1)].join(' · ')))}
}}

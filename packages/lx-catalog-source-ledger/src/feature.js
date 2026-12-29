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
  const aliases = new Map()
  const read = (values) => {
    const map = new Map()
    for (const item of list(values?.plugins ?? values)) {
      const repo = item.repository,
        key =
          item.url ??
          (repo?.url && repo.directory ? repo.url + '/tree/main/' + repo.directory : null)
      if (!key && !item.name) continue
      const id = text(key ?? aliases.get(item.name) ?? 'package/' + text(item.name))
        .replace(
          /^https:\/\/github\.com\/([^/]+\/[^/]+)\/tree\/[^/]+\//i,
          (_, owner) => owner.toLowerCase() + '/',
        )
        .replace(/\/$/, '')
      if (key && item.name)
        aliases.set(item.name, aliases.has(item.name) && aliases.get(item.name) !== id ? null : id)
      const v = item.versions?.[0]?.version ?? item.version
      const value = {
        version: v || null,
        tarball: item.tarball || null,
        name: item.name ?? null,
        observed: item.updatedAt ?? item.versions?.[0]?.publishTimestamp ?? null,
        merged: item.mergedAt ?? null,
      }
      map.set(id, map.has(id) ? null : value)
    }
    return map
  }
  const a = read(d.expected),
    b = read(d.actual),
    report = []
  const prefix = (d.prefix || '').toLowerCase()
  for (const id of new Set([...a.keys(), ...b.keys()])) {
    if (!id.toLowerCase().includes(prefix)) continue
    const ref = a.get(id),
      now = b.get(id)
    const code =
      ref === null || now === null
        ? 'duplicate'
        : !ref
          ? 'extra'
          : !now
            ? 'missing'
            : ['tarball', 'version', 'name'].some((k) => ref[k] && now[k] && ref[k] !== now[k])
              ? 'stale'
              : ['tarball', 'version'].some((k) => ref[k] && now[k])
                ? 'verified'
                : 'present'
    row(
      code,
      id,
      code === 'stale' ? (now.tarball || now.version) + ' → ' + (ref.tarball || ref.version) : '',
    )
    if (!['present', 'verified'].includes(code))
      report.push({ id, code, expected: ref, actual: now })
  }
  file('catalog-diff.json', report)
}

export const run=(data,options)=>execute(solve,data,options)
export function create(){return async()=>{
  const [en,zh]=await Promise.all([run(p.sample),run(p.sample,{zh:true})])
  return {head:p.title,rows:en.rows.slice(0,12).map(([k],j)=>[en,zh].map((v,i)=>[p.states[k][i],...v.rows[j].slice(1)].join(' · ')))}
}}

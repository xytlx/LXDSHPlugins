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
  const parse = (s) => {
    const m =
      /^v?(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-([a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*))?(?:\+[a-zA-Z0-9.-]+)?$/.exec(
        s,
      )
    return (
      m &&
      m.slice(1, 4).every((x) => Number.isSafeInteger(+x)) &&
      !m[4]
        ?.split('.')
        .some((x) => /^0\d+$/.test(x) || (/^\d+$/.test(x) && !Number.isSafeInteger(+x))) && {
        core: m.slice(1, 4).map(Number),
        pre: m[4]?.split('.') || [],
      }
    )
  }
  const compare = (a, b) => {
    for (let i = 0; i < 3; i++) if (a.core[i] !== b.core[i]) return a.core[i] - b.core[i]
    if (!a.pre.length || !b.pre.length) return b.pre.length - a.pre.length
    for (let i = 0; i < Math.min(a.pre.length, b.pre.length); i++) {
      const x = a.pre[i],
        y = b.pre[i]
      if (x === y) continue
      const nx = /^\d+$/.test(x),
        ny = /^\d+$/.test(y)
      return nx && ny ? Number(x) - Number(y) : nx ? -1 : ny ? 1 : x < y ? -1 : 1
    }
    return a.pre.length - b.pre.length
  }
  function accepts(host, spec) {
    if (typeof spec !== 'string' || !spec.trim()) return null
    let unknown = false
    for (const group of spec.split('||')) {
      let explicit = !host.pre.length
      const match = group
        .trim()
        .split(/\s+/)
        .every((token) => {
          if (token === '*') return true
          const [, op, v] = /^(>=|<=|>|<|=|~|\^)?(.+)$/.exec(token) || []
          const ref = parse(v)
          if (!ref) {
            unknown = true
            return false
          }
          if (ref.pre.length && String(ref.core) === String(host.core)) explicit = true
          const c = compare(host, ref)
          if (op === '~' || op === '^') {
            const i = op === '~' ? 1 : ref.core[0] ? 0 : ref.core[1] ? 1 : 2
            return c >= 0 && host.core.slice(0, i + 1).every((n, j) => n === ref.core[j])
          }
          return op === '>='
            ? c >= 0
            : op === '<='
              ? c <= 0
              : op === '>'
                ? c > 0
                : op === '<'
                  ? c < 0
                  : c === 0
        })
      if (match && explicit) return true
    }
    return unknown ? null : false
  }
  const hosts = list(d.hosts).map(parse)
  need(hosts.length === 2 && hosts.every(Boolean))
  const sets = new Map(),
    choices = []
  for (const p of list(d.packages)) {
    const name = text(p.name),
      v = parse(p.version)
    need(v)
    if (!sets.has(name)) sets.set(name, [])
    sets.get(name).push({ v, p, matches: hosts.map((host) => accepts(host, p.engines?.dsh)) })
  }
  for (const [name, options] of sets) {
    options.sort((x, y) => compare(y.v, x.v))
    const shared = options.find((x) => x.matches.every(Boolean))
    const pick = hosts.map((_, i) => (shared || options.find((x) => x.matches[i]))?.p ?? null)
    const status = shared
      ? 'common'
      : pick.every(Boolean)
        ? 'split'
        : options.some((x) => x.matches.includes(null))
          ? 'unknown'
          : 'blocked'
    row(status, name, pick.map((p) => p?.version || '—').join(' / '))
    choices.push({
      name,
      status,
      hosts: d.hosts,
      pick: pick.map(
        (p) =>
          p && { version: p.version, source: p.tarball ?? p.url ?? null, range: p.engines.dsh },
      ),
    })
  }
  file('versions.json', choices)
}

export const run=(data,options)=>execute(solve,data,options)
export function create(){return async()=>{
  const [en,zh]=await Promise.all([run(p.sample),run(p.sample,{zh:true})])
  return {head:p.title,rows:en.rows.slice(0,12).map(([k],j)=>[en,zh].map((v,i)=>[p.states[k][i],...v.rows[j].slice(1)].join(' · ')))}
}}

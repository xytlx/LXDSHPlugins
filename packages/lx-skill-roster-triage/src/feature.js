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
  const seen = new Set(),
    issues = []
  if (d.limit != null) need(Number.isInteger(d.limit) && d.limit > 0)
  for (const s of list(d.skills)) {
    const id = text(s.id),
      v = s.description,
      t = d.limit
    const bad =
      typeof s.provider !== 'string' ||
      !s.provider.trim() ||
      typeof v !== 'string' ||
      !v.trim() ||
      !v.isWellFormed()
    const breaks = !bad && t && v.length > t && !v.slice(0, t).isWellFormed()
    const status = seen.has(id)
      ? 'duplicate'
      : bad
        ? 'invalid'
        : breaks
          ? 'split'
          : t
            ? 'verified'
            : 'unknown'
    seen.add(id)
    const field = typeof s.provider !== 'string' || !s.provider.trim() ? 'provider' : 'description'
    row(
      status,
      id,
      status === 'duplicate'
        ? 'id'
        : breaks
          ? field + ' [' + (t - 1) + ']'
          : bad
            ? field
            : t
              ? v.length
              : tr('No limit supplied', '未提供阈值'),
    )
    if (!['verified', 'unknown'].includes(status))
      issues.push({
        id,
        status,
        field: status === 'duplicate' ? 'id' : field,
        safePrefix: breaks ? v.slice(0, t - 1) : undefined,
      })
  }
  file('skill-issues.json', issues)
  file(
    'reproduce.json',
    d.skills
      .filter(
        (
          (ids) => (x) =>
            ids.has(x.id)
        )(new Set(issues.map((y) => y.id))),
      )
      .map(({ id, provider, description }) => ({
        id,
        provider: typeof provider === 'string' ? provider : null,
        description,
      })),
  )
  file(
    'repair.txt',
    tr(
      'Use unique IDs, non-empty string providers and complete Unicode characters. Test each correction separately in an isolated profile.',
      '请使用唯一标识、非空字符串提供者和完整字符。在隔离配置中逐项复验。',
    ),
  )
}

export const run=(data,options)=>execute(solve,data,options)
export function create(){return async()=>{
  const [en,zh]=await Promise.all([run(p.sample),run(p.sample,{zh:true})])
  return {head:p.title,rows:en.rows.slice(0,12).map(([k],j)=>[en,zh].map((v,i)=>[p.states[k][i],...v.rows[j].slice(1)].join(' · ')))}
}}

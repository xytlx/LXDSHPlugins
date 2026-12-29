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
  let bytes = 0,
    seconds = 0,
    latest = -Infinity
  const spans = [],
    bars = [],
    details = []
  for (const s of list(d.servers)) {
    const id = text(s.id)
    const n = [s.description, s.catalog, s.definitions].map((x) =>
      x == null ? null : size(typeof x === 'string' ? x : JSON.stringify(x)),
    )
    const hasTime = [s.start, s.end].every(Number.isFinite) && s.end >= s.start
    if (hasTime) spans.push([s.start, s.end])
    const sum = n.reduce((a, v) => a + (v || 0), 0)
    bytes += sum
    const known = n.some((x) => x !== null)
    if (known) bars.push([id, sum, 'B'])
    row(
      hasTime ? 'measured' : 'unknown',
      id,
      (hasTime ? (s.end - s.start).toFixed(2) : '—') +
        ' s · ' +
        n.map((k) => k ?? '—').join(' / ') +
        ' B',
    )
    details.push({
      id,
      deferred: s.deferred,
      instructions: n[0],
      catalog: n[1],
      definitions: n[2],
      span: hasTime ? [s.start, s.end] : null,
    })
  }
  for (const [start, end] of spans.sort((x, y) => x[0] - y[0])) {
    seconds += Math.max(0, end - Math.max(start, latest))
    latest = Math.max(end, latest)
  }
  row(
    'total',
    tr('Combined intervals', '区间并集'),
    (spans.length ? seconds.toFixed(2) : '—') + ' s · ' + (bars.length ? bytes : '—') + ' B',
  )
  file('boot.json', {
    observedSeconds: spans.length ? seconds : null,
    bytes: bars.length ? bytes : null,
    details,
  })
  file(
    'retest.txt',
    tr(
      'Repeat with one service changed. Keep model, session and workload fixed. Compare elapsed union and each byte category. Missing fields are unknown.',
      '每次只修改一个服务，保持模型、会话与工作量相同，复测启动区间并集及每类字节。缺项不能算零。',
    ),
  )
  return { seconds, bytes, bars }
}

export const run=(data,options)=>execute(solve,data,options)
export function create(){return async()=>{
  const [en,zh]=await Promise.all([run(p.sample),run(p.sample,{zh:true})])
  return {head:p.title,rows:en.rows.slice(0,12).map(([k],j)=>[en,zh].map((v,i)=>[p.states[k][i],...v.rows[j].slice(1)].join(' · ')))}
}}

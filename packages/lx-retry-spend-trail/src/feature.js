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
  const last = new Map(),
    blocks = [],
    seen = new Set()
  let total = 0,
    covered = 0,
    tokens = 0,
    peak = 0
  for (const e of list(d.events)) {
    const key = JSON.stringify([text(e.session), text(e.kind)]),
      id = JSON.stringify([key, text(e.id)])
    if (seen.has(id)) continue
    seen.add(id)
    if (!e.error || !e.input) {
      last.delete(key)
      continue
    }
    let b = last.get(key)
    if (!b || b.error !== e.error || b.input !== e.input) {
      b = {
        session: e.session,
        kind: e.kind,
        error: e.error,
        input: e.input,
        first: e.at ?? e.id,
        n: 0,
        known: 0,
        tokens: 0,
      }
      last.set(key, b)
      blocks.push(b)
    }
    total++
    peak = Math.max(peak, ++b.n)
    if (Number.isSafeInteger(e.tokens) && e.tokens >= 0) {
      covered++
      b.known++
      tokens += e.tokens
      b.tokens += e.tokens
    }
  }
  for (const b of blocks) {
    row(
      b.n > 1 ? 'repeat' : 'single',
      b.session + ' / ' + b.kind + ' · ' + b.error,
      b.n +
        ' × · ' +
        (b.known ? b.tokens : '—') +
        ' tokens · ' +
        b.known +
        '/' +
        b.n +
        ' · ' +
        b.first,
    )
    delete b.input
  }
  file('retry-review.json', { total, covered, tokens: covered ? tokens : null, peak, blocks })
  file(
    'checklist.txt',
    tr(
      'Check ownership, first failure, missing usage and side effects. Pause the affected job manually. Recheck one request before resuming.',
      '先核对任务归属、首次失败、用量缺失与外部副作用。手动暂停异常任务，复查一次请求后再决定是否恢复。',
    ),
  )
  return { tokens, covered, peak, bars: blocks.map((x) => [x.kind + ' · ' + x.error, x.n, '×']) }
}

export const run=(data,options)=>execute(solve,data,options)
export function create(){return async()=>{
  const [en,zh]=await Promise.all([run(p.sample),run(p.sample,{zh:true})])
  return {head:p.title,rows:en.rows.slice(0,12).map(([k],j)=>[en,zh].map((v,i)=>[p.states[k][i],...v.rows[j].slice(1)].join(' · ')))}
}}

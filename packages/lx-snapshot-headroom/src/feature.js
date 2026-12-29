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
  const { free, reserve, per, planned } = d
  need(
    [free, reserve, per, planned].every((n) => Number.isFinite(n) && n >= 0 && n < 1e9) &&
      per >= 1 / 1073741824 &&
      Number.isInteger(planned) &&
      planned >= 1 &&
      planned <= 10000,
  )
  const capacity = Math.floor(Math.max(0, free - reserve) / per),
    gap = Math.max(0, reserve + planned * per - free)
  const batches = []
  if (capacity)
    for (let left = planned; left > 0; left -= capacity) batches.push(Math.min(left, capacity))
  row(gap ? 'blocked' : 'verified', tr('Shortfall', '缺口'), +gap.toFixed(4) + ' GiB')
  row(
    'capacity',
    tr('Maximum parallel sessions', '最大并发'),
    Math.min(capacity, planned) + ' / ' + planned,
  )
  row(
    'review',
    tr('Recheck free space between batches', '每批结束复核可用空间'),
    batches.slice(0, 30).join(' + ') + (batches.length > 30 ? '…' : ''),
  )
  row(
    'review',
    d.measured === true ? tr('Measured input', '输入为实测值') : tr('Assumption', '假设情景'),
    per + ' GiB',
  )
  file('capacity.json', {
    measured: d.measured === true,
    free,
    reserve,
    per,
    planned,
    capacity,
    gap,
    batches,
  })
  return {
    capacity,
    gap,
    bars: [
      [tr('Available', '可用'), free, 'GiB'],
      [tr('Reserved', '保留'), reserve, 'GiB'],
      [tr('Snapshots', '快照'), planned * per, 'GiB'],
    ],
  }
}

export const run=(data,options)=>execute(solve,data,options)
export function create(){return async()=>{
  const [en,zh]=await Promise.all([run(p.sample),run(p.sample,{zh:true})])
  return {head:p.title,rows:en.rows.slice(0,12).map(([k],j)=>[en,zh].map((v,i)=>[p.states[k][i],...v.rows[j].slice(1)].join(' · ')))}
}}

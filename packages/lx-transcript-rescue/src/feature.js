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
  const md = [],
    seen = new Set()
  let index = 0,
    last = -1
  const note = (code, s) => {
    row(code, 'L' + index, s)
    md.push('> L' + index + ' · ' + s)
  }
  const processLine = (line) => {
    ++index
    if (!line.trim()) return
    let e
    try {
      e = JSON.parse(line)
      if (!ok(e)) throw Error()
    } catch {
      note('invalid', tr('Unreadable record', '记录损坏'))
      return
    }
    if (e.type === 'session') return
    const n = e.seq
    if (Number.isSafeInteger(n)) {
      if (seen.has(n)) note('duplicate', tr('Repeated sequence ', '重复序号 ') + n)
      else if (last >= 0 && n !== last + 1)
        note('gap', tr('Sequence jump ', '序号跳变 ') + last + ' → ' + n)
      last = n
      seen.add(n)
    }
    const msg = e.data?.message ?? e.data ?? e
    if (e.type && !['user/message', 'assistant/message', 'message'].includes(e.type)) return
    const role =
      e.type === 'user/message' ? 'user' : e.type === 'assistant/message' ? 'assistant' : msg.role
    if (!['user', 'assistant'].includes(role)) return
    const content = Array.isArray(msg.content)
      ? msg.content
          .filter((x) => x?.type === 'text' && typeof x.text === 'string')
          .map((x) => x.text)
          .join('\n')
      : msg.content
    if (typeof content !== 'string' || !content.trim()) return
    const tag = 'L' + index + ' · ' + role
    md.push(
      '### ' +
        tag +
        '\n\n' +
        content
          .split(/\r?\n/)
          .map((v) => '    ' + v)
          .join('\n'),
    )
    row('recovered', tag, content.slice(0, 120))
  }
  if (typeof d === 'string') for (const line of d.split('\n')) processLine(line)
  else {
    need(d?.[Symbol.asyncIterator])
    for await (const line of d) processLine(line)
  }
  need(md.length, 'No readable JSONL conversation.', '找不到可用的 JSONL 会话记录。')
  file('recovered.md', md.join('\n\n'))
}

export const run=(data,options)=>execute(solve,data,options)
export function create(){return async()=>{
  const [en,zh]=await Promise.all([run(p.sample),run(p.sample,{zh:true})])
  return {head:p.title,rows:en.rows.slice(0,12).map(([k],j)=>[en,zh].map((v,i)=>[p.states[k][i],...v.rows[j].slice(1)].join(' · ')))}
}}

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
  text(d)
  let fence = '',
    inline = 0
  const changes = []
  const output = d
    .split('\n')
    .map((line, i) => {
      const mark = /^ {0,3}(\x60{3,}|~{3,})(.*)/.exec(line)
      if (fence) {
        if (mark && mark[1][0] === fence[0] && mark[1].length >= fence.length && !mark[2].trim())
          fence = ''
        return line
      }
      if (mark && !inline) {
        fence = mark[1]
        return line
      }
      if (/^(?: {4}|\t)/.test(line)) return line
      return line
        .split(/(\x60+)/)
        .map((part) => {
          if (part.startsWith('\x60')) {
            if (!inline || inline === part.length) inline = inline ? 0 : part.length
            return part
          }
          if (inline) return part
          return part.replace(
            /(^|[^\\])(\[[^\]\n]*\]\(\s*)(?:<\/([a-z]:\/[^<>\n]+)>|\/([a-z]:\/[^\s()<>]+))(?=\s*(?:\)|["']))/gi,
            (m, b, p, a, f) => {
              const revised = b + p + (a ? '<' + a + '>' : f)
              changes.push({ line: i + 1, was: m, now: revised })
              row('fixed', 'L' + (i + 1), a || f)
              return revised
            },
          )
        })
        .join('')
    })
    .join('\n')
  file('revised.md', output)
  file('undo.json', changes.reverse())
  if (changes.length) file('original.md', d)
}

export const run=(data,options)=>execute(solve,data,options)
export function create(){return async()=>{
  const [en,zh]=await Promise.all([run(p.sample),run(p.sample,{zh:true})])
  return {head:p.title,rows:en.rows.slice(0,12).map(([k],j)=>[en,zh].map((v,i)=>[p.states[k][i],...v.rows[j].slice(1)].join(' · ')))}
}}

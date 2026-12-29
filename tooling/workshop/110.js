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

import { stream } from './events.js'
export function samples(cases) {
  const list = []
  for (const [i, { wait, decode = 10, usage, retry, run }] of cases.entries()) {
    const time = (i + 1) * 10000,
      id = { turn: i + 1, step: 1 }
    list.push(['step/start', id, time])
    if (retry) list.push(['assistant/attempt', { ...id, stream: [] }, time + 1])
    const records =
      run ??
      (wait == null
        ? []
        : [{ type: 'chunk', time: time + wait, chunk: { type: 'text-delta', text: 'PRIVATE' } }])
    list.push([
      'assistant/message',
      {
        ...id,
        stream: records,
        usage,
        message: { content: [{ type: 'reasoning', text: 'PRIVATE' }] },
      },
      time + (wait ?? 0) + decode,
    ])
  }
  return { session: stream(list) }
}

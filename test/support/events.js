import assert from 'node:assert/strict'

export const t = (text) => ({ type: 'text', text })
export const u = (s, kind = 'user') => [
  'user/message',
  { role: 'user', source: { kind }, content: [t(s)] },
]
export const a = (turn, text, other = {}) => [
  'assistant/message',
  {
    turn,
    step: 1,
    stream: [],
    message: {
      role: 'assistant',
      content: typeof text === 'string' ? [t(text)] : text,
      source: { kind: 'model', provider: 'p', model: 'm' },
    },
    ...other,
  },
]
export function stream(items, own = 0) {
  const data = items.map(([type, d, time], seq) =>
    Object.freeze({ type, data: d, seq, time: time ?? 1000 * seq }),
  )
  return {
    seq: data.length,
    isOwnSeq: (i) => i >= own,
    async readEvents(from, until) {
      assert.ok(from >= 0 && until <= data.length && until >= from && until - from <= 256)
      return Object.freeze(data.slice(from, until))
    },
  }
}
export const inspect =
  (create) =>
  async (items, arg = '', options = {}) => {
    const session = Array.isArray(items) ? stream(items) : items
    const result = await create({ ctx: {} })({
      agent: { session },
      arg,
      signal: new AbortController().signal,
      ...options,
    })
    for (const r of [result.head, ...result.rows]) {
      assert.equal(r.length, 2)
      for (const s of r) {
        assert.equal(typeof s, 'string')
        assert.doesNotMatch(s, /NaN|undefined|PRIVATE|\u0000/)
      }
    }
    return [0, 1].map((i) => [result.head, ...result.rows].map((r) => r[i]).join('\n'))
  }

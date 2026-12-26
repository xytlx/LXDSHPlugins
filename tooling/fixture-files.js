// In-memory files for business rules. Host integration is exercised separately.
import assert from 'node:assert/strict'
export function io(files = {}) {
  const reads = [],
    lookups = []
  function get(name) {
    lookups.push(name)
    if (!Object.hasOwn(files, name)) throw Error('absent')
    return Buffer.from(files[name])
  }
  return {
    reads,
    lookups,
    async info(name) {
      return { size: get(name).length }
    },
    async bytes(name, limit, head = false) {
      const buf = get(name)
      reads.push(name)
      if (buf.length > limit && !head) throw Error('over test budget')
      return buf.subarray(0, limit ?? buf.length)
    },
    async text(name, limit) {
      return new TextDecoder('utf-8', { fatal: true }).decode(await this.bytes(name, limit))
    },
  }
}
export async function run(create, source, arg, op = 'check') {
  const files = io(source)
  const result = await create({ ctx: {} })({
    op,
    arg,
    files,
    agent: { session: {} },
    signal: new AbortController().signal,
  })
  return { result, files }
}
export function text(result, lang = 0) {
  assert.ok(Array.isArray(result.head) && Array.isArray(result.rows))
  for (const row of [result.head, ...result.rows]) {
    assert.equal(row.length, 2)
    for (const s of row) assert.ok(typeof s === 'string' && s.trim().length > 0)
  }
  return [result.head, ...result.rows].map((pair) => pair[lang]).join('\n')
}

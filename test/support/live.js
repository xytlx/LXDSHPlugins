import assert from 'node:assert/strict'
export const run =
  (create) =>
  async (arg, ctx = {}, agent = {}, opts = {}) => {
    const fn = create({ ctx })
    const item = await fn({ agent, signal: new AbortController().signal, arg, ...opts })
    const lines = [item.head, ...item.rows]
    for (const row of lines) {
      assert.equal(row.length, 2)
      for (const value of row) {
        assert.equal(typeof value, 'string')
        assert.doesNotMatch(value, /NaN|undefined|PRIVATE|\u0000/)
      }
    }
    return [0, 1].map((i) => lines.map((r) => r[i]).join('\n'))
  }

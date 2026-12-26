import assert from 'node:assert/strict'
import test from 'node:test'
import { create } from '../packages/lx-tool-spelling/src/feature.js'
import { run } from './support/live.js'
const check = run(create)
const tools = {
  getAll: () => ['read', 'real', 'edit_file', 'read_dir', 'write'].map((name) => ({ name })),
  execute() {
    throw Error('no calls')
  },
}
test('supports adjacent transpositions, capitalization, separators and exact matches', async () => {
  assert.match((await check('raed', { tools }))[0], /read · distance 1/)
  assert.match((await check('EDIT-FILE', { tools }))[1], /edit_file · 距离 0/)
  assert.match((await check('read', { tools }))[0], /Exact match/)
  const [ties] = await check('reap', { tools })
  assert.match(ties, /read · distance 1/)
  assert.match(ties, /real · distance 1/)
})
test('unrelated input receives no forced match and commands cannot be executed', async () => {
  assert.match((await check('quantum_butterfly', { tools }))[0], /No close/)
  await assert.rejects(check('read file', { tools }), (e) => !!e.copy)
})
test('a close spelling for an unavailable tool cannot leak into the suggestions', async () => {
  const [en] = await check('run_cdoe', { tools })
  assert.match(en, /No close/)
  assert.doesNotMatch(en, /run_code/)
  const [seen] = await check('run_cdoe', { tools: { getAll: () => [{ name: 'run_code' }] } })
  assert.match(seen, /run_code · distance 1/)
})

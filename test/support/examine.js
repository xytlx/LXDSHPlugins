import assert from 'node:assert/strict'
import { run, text } from '../../tooling/fixture-files.js'
export const examine = (create) => async (source, arg) => {
  const { result, files } = await run(create, source, arg)
  const en = text(result),
    zh = text(result, 1)
  for (const s of [en, zh]) assert.doesNotMatch(s, /NaN|undefined\b|PRIVATE|\u0000/)
  return [en, zh, files]
}

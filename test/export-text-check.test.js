import test from 'node:test'
import assert from 'node:assert/strict'
import { create } from '../packages/lx-export-text-check/src/feature.js'
import { run, text, io } from '../tooling/fixture-files.js'

test('line endings, spacing, lost glyphs and first mismatch are distinguishable', async () => {
  for (const [b, regex] of [
    ['甲\r\n乙😀 丙', /Identical/],
    ['甲\n乙😀 丙', /Line endings only/],
    ['甲\n 乙😀\t丙', /Whitespace only/],
    ['甲\n丙😀 乙', /Content changed/],
  ]) {
    const { result } = await run(create, { a: '甲\r\n乙😀 丙', b }, 'a | b')
    assert.match(text(result), regex)
    if (b.startsWith('甲\n丙')) {
      assert.match(text(result), /line 2.*column 1/i)
      assert.doesNotMatch(text(result), /乙|丙/)
    }
  }
})
test('astral characters count as one, shorter content and empty files are handled', async () => {
  const check = async (a, b) => text((await run(create, { a, b }, 'a|b')).result)
  assert.match(await check('😀X', '😀Y'), /column 2/)
  assert.match(await check('one\nend', 'one\n'), /line 2/i)
  assert.match(await check('', ''), /Identical/)
  await assert.rejects(run(create, { a: 'a' }, 'a'))
})

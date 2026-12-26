import test from 'node:test'
import assert from 'node:assert/strict'
import { create } from '../packages/lx-encoding-scout/src/feature.js'
import { run, text, io } from '../tooling/fixture-files.js'

test('UTF-8 BOM, CRLF plus standalone CR and LF, U+FFFD', async () => {
  const { result } = await run(create, { txt: '\uFEFF正常中文\r\nx\ny\r�' }, 'txt')
  assert.match(text(result), /UTF-8.*BOM/)
  assert.match(text(result), /CRLF 1.*LF 1.*CR 1/)
  assert.match(text(result), /1 replacement/)
  assert.match(text(result, 1), /混合换行/)
})
test('strict byte offsets for overlong, surrogate, truncated and impossible forms', async () => {
  for (const broken of [
    [0xc0, 0x80],
    [0xed, 0xa0, 0x80],
    [0xe2, 0x82],
    [0xf4, 0x90, 0x80, 0x80],
    [0x81],
    [0xe3, 0x22],
  ]) {
    const { result } = await run(
      create,
      { a: Buffer.concat([Buffer.from('中a'), Buffer.from(broken)]) },
      'a',
    )
    assert.match(text(result), /byte offset 4/)
  }
})
test('UTF-16 byte orders, broken surrogate and unmarked NUL, empty and plain Unicode', async () => {
  const u = Buffer.from('\ufeff雪\r\nx😀', 'utf16le')
  for (const [data, word] of [
    [u, 'UTF-16LE'],
    [Buffer.from(u).swap16(), 'UTF-16BE'],
    [Buffer.from([255, 254, 0, 216]), 'offset 2'],
    ['a\0b', 'NUL'],
    ['', 'Empty'],
    ['α😀中', 'UTF-8'],
  ]) {
    const { result } = await run(create, { a: data }, 'a')
    assert.ok(text(result).includes(word), word)
  }
})

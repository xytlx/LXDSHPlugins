import test from 'node:test'
import assert from 'node:assert/strict'
import { create } from '../packages/lx-image-request-size/src/feature.js'
import { run, text, io } from '../tooling/fixture-files.js'

function png(width, height) {
  const b = Buffer.alloc(45)
  Buffer.from('89504e470d0a1a0a0000000d49484452', 'hex').copy(b)
  b.writeUInt32BE(width, 16)
  b.writeUInt32BE(height, 20)
  return b
}
test('per-image padded payload, total, formats and exact excess', async () => {
  const g = Buffer.concat([Buffer.from('GIF89a'), Buffer.from([4, 0, 3, 0, 0, 0, 0, 0])])
  const { result } = await run(create, { 'x.png': png(128, 40), 'x.gif': g }, '64 B | x.png | x.gif')
  assert.match(text(result), /16 B over/)
  assert.match(text(result), /PNG.*128 × 40.*60 B/)
  assert.match(text(result), /GIF.*4 × 3.*20 B/)
  assert.match(text(result, 1), /超出 16 B/)
})
test('jpeg SOF and WebP extended headers, exact boundary', async () => {
  const jpg = Buffer.from('ffd8ffe100040000ffc0000b0800f0014001011100ffd9', 'hex')
  const web = Buffer.from('524946461600000057454250565038580a000000000000003f0100ef0000', 'hex')
  const { result } = await run(create, { one: jpg, two: web }, '72 B | one | two')
  assert.match(text(result), /JPEG.*320 × 240/)
  assert.match(text(result), /WebP.*320 × 240/)
  assert.match(text(result), /0 B left/)
})
test('a renamed document, impossible size or zero width is never budgeted as an image', async () => {
  for (const bytes of ['not an image', png(0, 13), Buffer.from('ffd8ffe10001ff', 'hex')])
    await assert.rejects(run(create, { a: bytes }, 'a'))
  await assert.rejects(run(create, { a: png(1, 1) }, '0 B | a'))
})

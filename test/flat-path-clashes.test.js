import test from 'node:test'
import assert from 'node:assert/strict'
import { create } from '../packages/lx-flat-path-clashes/src/feature.js'
import { examine } from './support/examine.js'
const check = examine(create)
test('proposed names reserve future names and handle case, normalization and device names', async () => {
  const [s, z] = await check(
    { f: 'a/x.txt\nb/X.txt\nd/X (2).txt\nA/é.png\nB/e\u0301.png\nfile.\ncon.txt\npath\\Log.TXT' },
    'f',
  )
  assert.match(s, /X \(3\)\.txt/)
  assert.match(s, /é \(2\)\.png/u)
  assert.match(s, /_con\.txt/)
  assert.match(s, /file\.\tfile\b/)
  assert.match(z, /重名|冲突/)
  await assert.rejects(check({ f: 'a/\n' }, 'f'))
})

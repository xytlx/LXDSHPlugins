import test from 'node:test'
import assert from 'node:assert/strict'
import { create } from '../packages/lx-run-input-gates/src/feature.js'
import { examine } from './support/examine.js'
const check = examine(create)
test('each manifest item is checked without treating absent, blocked or missing markers as ready', async () => {
  const [s, z, io] = await check(
    { f: 'path,marker\na,\nb,\nc,key\nd,key\n../x,\ne,key', a: '1', b: '', d: 'PRIVATE', e: 'key' },
    'f',
  )
  assert.match(s, /2\/6 ready/i)
  assert.match(s, /b.*empty/)
  assert.match(s, /c.*unavailable/)
  assert.match(s, /d.*marker missing/)
  assert.match(s, /blocked/)
  assert.ok(!io.lookups.includes('../x'))
  assert.match(z, /空文件/)
  await assert.rejects(check({ f: 'path,marker\n' + 'z,\n'.repeat(25) }, 'f'))
})

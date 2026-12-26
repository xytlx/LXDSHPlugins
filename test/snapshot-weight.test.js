import assert from 'node:assert/strict'
import test from 'node:test'
import { create } from '../packages/lx-snapshot-weight/src/feature.js'
import { examine } from './support/examine.js'
const check = examine(create)
test('ranks only listed project files, groups totals and never reads file bodies', async () => {
  const [en, zh, files] = await check(
    {
      list: 'data/sample one.bin\ndata/记录\nother.txt\n./other.txt\nmissing\n../skip\n',
      'data/sample one.bin': 'PRIVATE---',
      'data/记录': '12345',
      'other.txt': '12345',
    },
    'list',
  )
  assert.match(en, /3 files · 20 B/)
  assert.match(en, /data · 15 B · 75.0%/)
  assert.match(zh, /重复 1 · 不可用 1 · 拒绝 1/)
  assert.deepEqual(files.reads, ['list'])
  assert.ok(!files.lookups.includes('../skip'))
})
test('no division by zero or silent skipping of excess entries', async () => {
  assert.match((await check({ l: 'empty\n', empty: '' }, 'l'))[0], /0 B/)
  await assert.rejects(
    check({ l: Array.from({ length: 301 }, (_, i) => 'x' + i).join('\n') }, 'l'),
    (e) => !!e.copy,
  )
})

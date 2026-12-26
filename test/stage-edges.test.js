import assert from 'node:assert/strict'
import test from 'node:test'
import { create } from '../packages/lx-stage-edges/src/feature.js'
import { examine } from './support/examine.js'
const check = examine(create)
test('classifies porcelain v1 without trimming the leading status column', async () => {
  const [en, zh] = await check(
    {
      s: ' M unstaged text.md\nMM chart.ts\nA  only.txt\nRM before -> now.ts\nUU conflict.txt\n?? note file.md\n!! ignored.txt\n',
    },
    's',
  )
  assert.match(en, /2 partial · 1 conflicts · 1 untracked/)
  assert.match(en, /Unstaged · unstaged text.md/)
  assert.match(en, /Staged · only.txt/)
  assert.match(zh, /部分暂存 · before → now.ts/)
  assert.match(zh, /忽略 1/)
})
test('Git C quoting, escapes and unknown formats cannot create phantom records', async () => {
  const [en] = await check(
    { s: '?? "\\346\\265\\213\\350\\257\\225.md"\nR  "a -> b" -> "new name"\n## main\n' },
    's',
  )
  assert.match(en, /测试.md/)
  assert.match(en, /a -> b → new name/)
  await assert.rejects(check({ s: '1 .M N... 100644 100644\n' }, 's'), (e) => !!e.copy)
  assert.match((await check({ s: '' }, 's'))[1], /空快照/)
})

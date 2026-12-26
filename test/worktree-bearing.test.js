import assert from 'node:assert/strict'
import test from 'node:test'
import { create } from '../packages/lx-worktree-bearing/src/feature.js'
import { examine } from './support/examine.js'
const check = examine(create)
test('selects the deepest directory boundary and strips lock and prune reasons', async () => {
  const listing =
    'worktree D:/Main\nHEAD abcd\nbranch refs/heads/main\n\nworktree D:/Main/new\nHEAD abc\nbranch refs/heads/next\nlocked PRIVATE\n\nworktree D:/Main/newer\nHEAD cde\ndetached\nprunable PRIVATE\n\n'
  const [en] = await check({ w: listing }, 'w | d:\\main\\new\\paper.md')
  assert.match(en, /next · locked/)
  assert.doesNotMatch(en, /main ·/)
  assert.match((await check({ w: listing }, 'w | D:/Main/newer'))[1], /游离.*可清理/)
  assert.match((await check({ w: listing }, 'w | D:/Mainland'))[0], /No matching/)
})
test('relative targets and non-porcelain snapshots require correction', async () => {
  for (const [w, p] of [
    ['worktree /a\nbare\n', 'relative'],
    ['git status', '/a'],
  ])
    await assert.rejects(check({ w }, 'w | ' + p), (e) => !!e.copy)
})
test('preserves POSIX case and refuses ambiguous records', async () => {
  const input = 'worktree /Tmp/Main\nbranch refs/heads/topic/sub\n'
  assert.match((await check({ t: input }, 't | /Tmp/Main/f'))[0], /topic\/sub/)
  assert.match((await check({ t: input }, 't | /tmp/Main/f'))[0], /No matching/)
  assert.match((await check({ t: input + '\n' + input }, 't | /Tmp/Main/f'))[0], /Ambiguous/)
})

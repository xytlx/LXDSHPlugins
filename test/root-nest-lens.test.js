import assert from 'node:assert/strict'
import test from 'node:test'
import { create } from '../packages/lx-root-nest-lens/src/feature.js'
import { examine } from './support/examine.js'
const check = examine(create)
test('handles JSONC, Windows paths, nested and remote entries without opening roots', async () => {
  const list = [
    { path: 'D:/Test' },
    { path: 'd:\\TEST\\' },
    { path: 'D:/test/figures' },
    { path: 'D:/tester' },
    { path: '${workspaceFolder}/tmp' },
    { uri: 'vscode-remote://PRIVATE/a' },
    { path: './root/' },
    { path: 'root/../root' },
  ]
  const text =
    '{ // example\n"folders":[' + list.map((x) => JSON.stringify(x)).join(',') + ',], /* block */ }'
  const [en, zh, files] = await check({ 'x.code-workspace': text }, 'x.code-workspace')
  assert.match(en, /2 duplicates · 1 nested/)
  assert.match(zh, /远程 1 · 变量 1/)
  assert.deepEqual(files.reads, ['x.code-workspace'])
})
test('sibling prefixes and case-sensitive POSIX paths do not collide', async () => {
  const [en] = await check(
    { x: JSON.stringify({ folders: [{ path: '/tmp/A' }, { path: '/tmp/a' }, { path: '/tmp/aa' }] }) },
    'x',
  )
  assert.match(en, /0 duplicates · 0 nested/)
  await assert.rejects(check({ bad: '{/*' }, 'bad'), (e) => !!e.copy)
})

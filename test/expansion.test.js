import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import panels from '../tooling/panels.json' with { type: 'json' }
import { artifact } from '../tooling/web-dock.js'

test('the expansion keeps previous installers and adds versioned independent packages', async () => {
  assert.equal(panels.slice(0, 20).filter((p) => !p.version).length, 20)
  assert.ok(panels.length >= 28)
  for (const p of panels.slice(20)) {
    const folder = new URL('../packages/' + p.id + '/', import.meta.url)
    const text = (path) => readFile(new URL(path, folder), 'utf8')
    const pack = JSON.parse(await text('package.json'))
    assert.equal(pack.version, '0.2.0')
    assert.match(await text('README.md'), new RegExp(p.id + '-0.2.0.tgz'))
    assert.ok(!pack.scripts && !pack.dependencies)
    if (p.history) {
      assert.ok(pack.files.includes('src/history.js'))
      assert.doesNotMatch(
        await text('src/history.js'),
        /snapshotEvents|eventAt\(|ownEvents|\.append\(/,
      )
    }
    const src = artifact(p)
    assert.match(src, /Copy report/)
    assert.match(src, /复制报告/)
    assert.match(src, /Back to result/)
    assert.doesNotMatch(src, /clipboard\.read|fetch\(|innerHTML/)
    assert.ok(p.intro[0].endsWith('.') && p.intro[1].endsWith('。'))
    assert.ok(p.noInput || (p.hint[0] && p.example))
    for (const field of ['heading', 'title', 'limits', 'detail', 'intro', 'action', 'retain']) {
      assert.equal(p[field].length, 2)
      assert.match(p[field][1], /[\u3400-\u9fff]/u)
      assert.doesNotMatch(p[field][0], /[\u3400-\u9fff]/u)
    }
  }
})

import { createUserCommand } from '../tooling/runtime/user-command-v2.js'
import { problem } from '../tooling/runtime/kit.js'
test('a failed inspection can switch language without dropping its recovery hint or invoking the tool again', async () => {
  let calls = 0
  const agent = {}
  const command = createUserCommand(
    {
      command: 'lx',
      identity: 'LX',
      verb: 'test',
      heading: ['Help', '使用说明'],
      intro: ['Inspect', '检查'],
      detail: ['Local', '本地'],
      hint: ['File', '文件'],
    },
    null,
    async () => {
      calls++
      problem('Invalid file', '文件有误')
    },
  )
  const run = (rawInput) => command({ agent, rawInput, signal: new AbortController().signal })
  assert.equal((await run('test bad')).kind, 'error')
  await run('zh-CN')
  const result = await run('show')
  assert.equal(result.kind, 'error')
  assert.match(result.text, /文件有误/)
  assert.equal(calls, 1)
})

import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import panels from '../tooling/panels.json' with { type: 'json' }
import { run, text } from '../tooling/fixture-files.js'
test('the 24 file examples in the new public walkthrough reproduce the documented evidence', async () => {
  const root = new URL('../examples/third/', import.meta.url)
  const guide = await readFile(new URL('README.md', root), 'utf8')
  let cases = 0
  for (const p of panels.slice(60)) {
    if (
      !p.files ||
      p.id === 'lx-revision-residue' ||
      p.id === 'lx-cell-line-view' ||
      p.id === 'lx-slide-edge-audit' ||
      p.id === 'lx-bookmark-field-check'
    )
      continue
    const start = '/' + p.command + ' ' + p.verb + ' '
    const command = guide.split('\n').find((value) => value.startsWith(start))
    assert.ok(command, p.id)
    const arg = command.slice(start.length)
    const files = {}
    const paths = arg.split(' | ').filter((field) => field.startsWith('r3/'))
    if (p.command === 'lxprecheck') paths.push('r3/notes.md', 'r3/paper.txt', 'r3/guide.md')
    for (const file of paths) {
      assert.match(file, /^r3\/[\w./-]+$/u)
      assert.ok(!file.includes('..'))
      files[file] = await readFile(new URL(file, root))
    }
    const { create } = await import('../packages/' + p.id + '/src/feature.js')
    const { result } = await run(create, files, arg, p.verb)
    assert.ok(guide.includes(result.head[0]), p.id + ' · ' + result.head[0])
    assert.ok(guide.includes(result.head[1]), p.id + ' · ' + result.head[1])
    for (const lang of [0, 1]) assert.doesNotMatch(text(result, lang), /PRIVATE|NaN|undefined/u)
    cases++
  }
  assert.equal(cases, 24)
})

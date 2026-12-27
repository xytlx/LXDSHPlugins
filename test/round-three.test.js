import test from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import panels from '../tooling/panels.json' with { type: 'json' }
import collection from '../package.json' with { type: 'json' }
const source = (path) => readFile(new URL('../packages/' + path, import.meta.url), 'utf8')
test('the first 60 publishable file sets and normalized source bytes are unchanged', async () => {
  const index = createHash('sha256')
  for (const { id } of panels.slice(0, 60)) {
    const pkg = JSON.parse(await source(id + '/package.json'))
    assert.equal(pkg.version, '0.3.0')
    for (const file of [
      ...new Set([...pkg.files, 'LICENSE', 'package.json', 'README.md']),
    ].sort()) {
      const name = id + '/' + file
      const body = (await source(name)).replaceAll('\r\n', '\n')
      index.update(name + ' ' + createHash('sha256').update(body).digest('hex') + '\n')
    }
  }
  assert.equal(
    index.digest('hex'),
    '01ac66fa7aa9bb0cbd6cfde6b9b8fdbf68acb449984588eae4258b26d6cd9601',
  )
})
test('the new forty are separate builds with a clear input contract', async () => {
  assert.equal(panels.length, 100)
  assert.equal(collection.version, '0.4.0')
  const added = panels.slice(60)
  assert.equal(added.filter((p) => p.files).length, 28)
  assert.equal(added.filter((p) => p.skill).length, 6)
  assert.equal(added.filter((p) => p.dashboard).length, 7)
  for (const p of added) {
    assert.equal(p.version, collection.version)
    assert.equal(!!p.tool, !!p.files)
    assert.ok(p.noInput || (p.example && p.hint.every(Boolean)))
    assert.equal(JSON.parse(await source(p.id + '/package.json')).version, p.version)
    assert.ok((await source(p.id + '/README.md')).includes(p.id + '-0.4.0.tgz'))
    for (const k of ['title', 'action', 'heading', 'intro', 'limits', 'detail', 'retain']) {
      assert.match(p[k][1], /[\u3400-\u9fff]/u)
      assert.doesNotMatch(p[k][0], /[\u3400-\u9fff]/u)
    }
  }
})

import test from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import panels from '../tooling/panels.json' with { type: 'json' }
import collection from '../package.json' with { type: 'json' }
const source = (path) => readFile(new URL('../packages/' + path, import.meta.url), 'utf8')
test('all 100 normalized package payloads match the reviewed 0.4.1 source', async () => {
  const index = createHash('sha256')
  for (const { id } of panels) {
    const pkg = JSON.parse(await source(id + '/package.json'))
    assert.equal(pkg.version, collection.version)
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
    'd0857bf6bb61565f49d74b048e60dbd73e52b3c0896ae8ea24e776cefa6eeb32',
  )
})
test('the new forty are separate builds with a clear input contract', async () => {
  assert.equal(panels.length, 100)
  assert.equal(collection.version, '0.4.1')
  const added = panels.slice(60)
  assert.equal(added.filter((p) => p.files).length, 28)
  assert.equal(added.filter((p) => p.skill).length, 6)
  assert.equal(added.filter((p) => p.dashboard).length, 7)
  for (const p of added) {
    assert.equal(p.version, '0.4.0')
    assert.equal(!!p.tool, !!p.files)
    assert.ok(p.noInput || (p.example && p.hint.every(Boolean)))
    assert.equal(JSON.parse(await source(p.id + '/package.json')).version, collection.version)
    assert.ok((await source(p.id + '/README.md')).includes(p.id + '-0.4.1.tgz'))
    for (const k of ['title', 'action', 'heading', 'intro', 'limits', 'detail', 'retain']) {
      assert.match(p[k][1], /[\u3400-\u9fff]/u)
      assert.doesNotMatch(p[k][0], /[\u3400-\u9fff]/u)
    }
  }
})

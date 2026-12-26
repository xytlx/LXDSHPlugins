import assert from 'node:assert/strict'
import { readFile, readdir } from 'node:fs/promises'
import test from 'node:test'
import panels from '../tooling/panels.json' with { type: 'json' }
import { artifact } from '../tooling/web-dock.js'

const file = (p) => new URL('../' + p, import.meta.url)
const read = async (p) => readFile(file(p), 'utf8')
test('one command and one independently installable package per catalog entry', async () => {
  assert.equal(panels.length, 20)
  const ids = panels.map((d) => d.id)
  assert.deepEqual((await readdir(file('packages/'))).sort(), ids.sort())
  for (const field of ['command', 'id', 'identity', 'path', 'tool']) {
    const keys = panels.map((d) => d[field]).filter(Boolean)
    assert.equal(new Set(keys).size, keys.length)
  }
  for (const d of panels) {
    const base = 'packages/' + d.id + '/'
    const pkg = JSON.parse(await read(base + 'package.json'))
    assert.equal(pkg.name, d.id)
    assert.equal(pkg.version, '0.1.0')
    assert.equal(pkg.engines.dsh, '0.3.0-rc.5')
    assert.equal(pkg.license, 'MIT')
    assert.equal(pkg.dependencies, undefined)
    assert.equal(pkg.scripts, undefined)
    assert.equal(await read(base + 'LICENSE'), await read('LICENSE'))
    for (const entry of pkg.files) {
      assert.ok(!entry.split('/').includes('..'))
      assert.ok((await readFile(file(base + entry))).length)
    }
    assert.equal(await read(base + 'src/client.js'), artifact(d))
    for (const language of ['en', 'zh']) {
      const meta = JSON.parse(await read(base + 'locale/' + language + '.json')).meta
      assert.ok(meta.title && meta.description)
    }
  }
})
test('the public guide, release links and screenshots cover all packages', async () => {
  const index = await read('README.md')
  for (const d of panels) {
    const link = 'https://github.com/xytlx/LXDSHPlugins/releases/download/v0.1.0/' + d.id + '-0.1.0.tgz'
    assert.ok(index.includes(link) && index.includes('/' + d.command + ' help'))
    const text = await read('docs/' + d.id + '.md')
    for (const name of ['en', 'zh-CN', 'help-en', 'help-zh-CN']) {
      const image = await readFile(file('docs/screenshots/' + d.id + '/' + name + '.png'))
      assert.equal(image.subarray(0, 8).toString('hex'), '89504e470d0a1a0a')
      assert.ok(image.readUInt32BE(16) > 320)
    }
    assert.ok(text.includes('/' + d.command + ' help') && text.includes(d.identity))
  }
})

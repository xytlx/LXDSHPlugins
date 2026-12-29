import assert from 'node:assert/strict'
import { readFile, readdir } from 'node:fs/promises'
import test from 'node:test'
import panels from '../tooling/panels.json' with { type: 'json' }
import additions from '../tooling/workshop/tools.json' with { type: 'json' }
import { artifact } from '../tooling/web-dock.js'

const file = (p) => new URL('../' + p, import.meta.url)
const read = async (p) => readFile(file(p), 'utf8')
test('one command and one independently installable package per catalog entry', async () => {
  assert.equal(panels.length, 100)
  const fifth=JSON.parse(await read('tooling/resilience/suite.json'))
  const ids = panels.concat(additions,fifth).map((d) => d.id)
  assert.deepEqual((await readdir(file('packages/'))).sort(), ids.sort())
  for (const field of ['command', 'id', 'identity', 'path', 'tool']) {
    const keys = panels.map((d) => d[field]).filter(Boolean)
    assert.equal(new Set(keys).size, keys.length)
  }
  for (const d of panels) {
    const base = 'packages/' + d.id + '/'
    const pkg = JSON.parse(await read(base + 'package.json'))
    assert.equal(pkg.name, d.id)
    assert.equal(pkg.version, '0.4.1')
    assert.equal(pkg.engines.dsh, '0.3.0-rc.5 || 0.4.0-rc.1')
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
  const cn = await read('README.zh-CN.md')
  for (const d of panels) {
    const link =
      'https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/' +
      d.id +
      '-' +
      '0.4.1' +
      '.tgz'
    assert.ok(index.includes(link) && index.includes('/' + d.command + ' help'))
    assert.ok(cn.includes(link) && cn.includes('/' + d.command + ' help'))
    const text = await read('docs/' + d.id + '.md')
    for (const name of ['en', 'zh-CN', 'help-en', 'help-zh-CN']) {
      const image = await readFile(file('docs/screenshots/' + d.id + '/' + name + '.png'))
      assert.equal(image.subarray(0, 8).toString('hex'), '89504e470d0a1a0a')
      assert.ok(image.readUInt32BE(16) > 320)
    }
    assert.ok(text.includes('/' + d.command + ' help') && text.includes(d.identity))
  }
})

test('each plugin declares working local storefront images outside its install payload', async () => {
  const icons = new Set()
  for (const d of panels) {
    const base = 'packages/' + d.id + '/'
    const pkg = JSON.parse(await read(base + 'package.json'))
    const names = JSON.parse(await read(base + 'screenshots.json'))
    assert.deepEqual(names, [
      'preview/zh-CN.png',
      'preview/en.png',
      'preview/help-zh-CN.png',
      'preview/help-en.png',
    ])
    for (const path of names) {
      const source = 'docs/screenshots/' + d.id + '/' + path.split('/').at(-1)
      assert.ok((await readFile(file(source))).equals(await readFile(file(base + path))))
      assert.ok(!pkg.files.includes(path))
    }
    const png = await readFile(file(base + 'assets/market.png'))
    assert.ok(png.equals(await readFile(file('docs/icons/' + d.id + '.png'))))
    assert.equal(png.readUInt32BE(16), 180)
    assert.equal(png.readUInt32BE(20), 180)
    assert.ok(!pkg.files.includes('assets/market.png'))
    icons.add(png.toString('base64'))
  }
  assert.equal(icons.size, 100)
})

test('offline guide offers a native dialog for natural-size screenshots and illustrated input help', async () => {
  const html = await read('tooling/gallery.html')
  const js = await read('tooling/gallery.js')
  assert.match(html, /<dialog /)
  assert.match(html, /id="prep"/)
  assert.match(js, /showModal\(\)/)
  assert.match(js, /\.close\(\)/)
  assert.doesNotMatch(js, /innerHTML|eval\(|\.readText\(/)
})

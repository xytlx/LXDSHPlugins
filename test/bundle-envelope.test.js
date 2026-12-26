import assert from 'node:assert/strict'
import test from 'node:test'
import { create } from '../packages/lx-bundle-envelope/src/feature.js'
import { examine } from './support/examine.js'
const check = examine(create)
import { gzipSync } from 'node:zlib'
function archive(items) {
  const parts = []
  for (const [name, body, type = '0'] of items) {
    const data = Buffer.from(body),
      h = Buffer.alloc(512)
    h.write(name)
    h.write('0000644', 100)
    h.write(data.length.toString(8).padStart(11, '0'), 124)
    h.fill(32, 148, 156)
    h.write(type, 156)
    h.write('ustar', 257)
    h.write(
      h
        .reduce((x, b) => x + b, 0)
        .toString(8)
        .padStart(6, '0') + '\0 ',
      148,
    )
    parts.push(h, data, Buffer.alloc((512 - (data.length % 512)) % 512))
  }
  return gzipSync(Buffer.concat([...parts, Buffer.alloc(1024)]))
}
const manifest = (extra) => [
  'package/package.json',
  JSON.stringify({
    name: 'lx-demo',
    version: '1.0.0',
    dsh: { bundle: { patch: './cordis.patch.yml' }, client: { platform: 'web' } },
    exports: { '.': './src/index.js', './client': './src/client.js' },
    ...extra,
  }),
]
const files = [
  ['package/src/index.js', 'PRIVATE'],
  ['package/src/client.js', 'PRIVATE'],
  ['package/cordis.patch.yml', '- insert: []'],
]
test('detects missing patch, web client entry and lifecycle hooks without evaluating package code', async () => {
  const [en, zh] = await check(
    { 'demo.tgz': archive([manifest({ scripts: { postinstall: 'PRIVATE' } }), files[0]]) },
    'demo.tgz',
  )
  assert.match(en, /missing · cordis.patch.yml/)
  assert.match(en, /missing · src\/client.js/)
  assert.match(zh, /安装脚本 · postinstall/)
  const [ok] = await check({ 'p.tgz': archive([manifest(), ...files]) }, 'p.tgz')
  assert.match(ok, /3 declared files present/)
})
test('refuses traversal, duplicate entries, links, damaged headers and invalid gzip input', async () => {
  for (const item of [
    ['package/../x', ''],
    ['package/src/index.js', ''],
    ['package/link', '', '2'],
  ]) {
    await assert.rejects(
      check({ 'p.tgz': archive([manifest(), ...files, item]) }, 'p.tgz'),
      (e) => !!e.copy,
    )
  }
  for (const bytes of ['bad', gzipSync(Buffer.alloc(1536, 65))])
    await assert.rejects(check({ 'p.tgz': bytes }, 'p.tgz'), (e) => !!e.copy)
})

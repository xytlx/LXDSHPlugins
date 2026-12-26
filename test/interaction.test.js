import assert from 'node:assert/strict'
import test from 'node:test'
import { createInteraction } from '../packages/lx-byte-selvedge/src/interaction.js'

function preference(initial, options = {}) {
  const state = { value: initial, writes: 0 }
  const storage = {
    get: () => {
      if (options.blockRead) throw Error('private file path')
      return state.value
    },
    set: async (v) => {
      if (options.blockWrite) throw Error('private write detail')
      state.writes++
      state.value = v
    },
  }
  return { state, storage }
}

test('first launch and damaged preferences use English; help never persists a default', async () => {
  for (const initial of [null, undefined, {}, 'AUTO', 'fr', 'zh', 'en-US', 42, true, 'en']) {
    const p = preference(initial)
    const app = createInteraction(p.storage)
    const out = await app.command('')
    assert.equal(app.language(), 'en')
    assert.equal(out.kind, 'success')
    assert.match(out.text, /lx_read_text/)
    assert.match(out.text, /\/lxread zh-CN/)
    assert.match(out.text, /4096/)
    assert.equal(p.state.writes, 0)
  }
})

test('manual switches persist, are bidirectional and cannot be set to a third language', async () => {
  const p = preference()
  const first = createInteraction(p.storage)
  assert.equal((await first.command(' zh-CN ')).kind, 'success')
  assert.equal(first.language(), 'zh-CN')
  assert.match((await first.command('')).text, /续读/)
  const again = createInteraction(p.storage)
  assert.equal(again.language(), 'zh-CN')
  assert.equal((await again.command('invalid')).kind, 'error')
  assert.equal(again.language(), 'zh-CN')
  assert.equal((await again.command('en')).kind, 'success')
  assert.equal(p.state.value, 'en')
  assert.equal(p.state.writes, 2)
})

test('no storage, failed read and failed save preserve a usable current preference', async () => {
  for (const storage of [
    null,
    preference('zh-CN', { blockRead: true, blockWrite: true }).storage,
    preference('bad', { blockWrite: true }).storage,
  ]) {
    const app = createInteraction(storage)
    assert.equal(app.language(), 'en')
    const result = await app.command('zh-CN')
    assert.match(result.text, /未保存/)
    assert.doesNotMatch(result.text, /private/)
    assert.equal(app.language(), 'zh-CN')
  }
})

test('rendering separates progress and cursor from unmodified user data in either language', async () => {
  const app = createInteraction(preference('en').storage)
  const value = {
    start: 0,
    end: 4,
    total: 190,
    done: false,
    next_cursor: 'example',
    text: '  中文\r\n👨‍👩‍👧\ufeff\n',
  }
  for (const lang of ['en', 'zh-CN']) {
    await app.command(lang)
    const result = app.render(value)
    assert.equal(result[0].type, 'text')
    assert.match(result[0].text, /example/)
    assert.match(result[0].text, lang === 'en' ? /bytes/i : /字节/)
    assert.ok(result[0].text.endsWith(value.text))
    const empty = app.render({ start: 0, end: 0, total: 0, done: true, next_cursor: '', text: '' })
    assert.match(empty[0].text, lang === 'en' ? /end of file/i : /已读完/)
    assert.doesNotMatch(empty[0].text, /example/)
  }
})

test('all typed diagnostics have a short recovery message in both languages', async () => {
  const app = createInteraction(preference('en').storage)
  for (const code of [
    'INPUT',
    'PATH',
    'CURSOR',
    'WORKSPACE',
    'CHANGED',
    'REGULAR',
    'UNVERIFIED',
    'NOT_TEXT',
    'CANCELLED',
    'ACCESS',
    'unknown',
  ]) {
    await app.command('en')
    const en = app.explain(code)
    assert.match(en, /[A-Za-z]{3,}/)
    assert.doesNotMatch(en, /unknown|undefined/)
    await app.command('zh-CN')
    assert.match(app.explain(code), /[\u4e00-\u9fa5]/)
    assert.notEqual(en, app.explain(code))
  }
})

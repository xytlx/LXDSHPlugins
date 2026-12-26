import test from 'node:test'
import { readFile } from 'node:fs/promises'
import assert from 'node:assert/strict'
import { createReader, createHostReader } from '../packages/lx-byte-selvedge/src/reader.js'

const file_path = 'data/sample.json'
function setup(input = '0123456789abcdef') {
  const f = {
    bytes: Buffer.from(input),
    root: '/project',
    cwd: '/project',
    key: 'f1',
    version: 'r1',
    rootKey: 'root',
    local: true,
    links: new Set(),
    ranges: [],
    history: [],
    time: 0,
    controller: new AbortController(),
    session: { id: 's', header: { cwd: '/project' } },
  }
  const fs = {
    async resolve(name) {
      f.history.push('resolve')
      return name === f.cwd ? { targetKey: f.rootKey } : { targetKey: f.key }
    },
    contains: (root, t) => !f.outside && root.targetKey === f.rootKey && t.targetKey === f.key,
    async lstat(name, opts, signal) {
      f.history.push('lstat')
      if (f.links.has(name)) return { type: 'symlink' }
      if (name === f.cwd || name === 'data') return { type: 'directory' }
      return f.absent ? undefined : { type: f.kind ?? 'file' }
    },
    async stat(t) {
      f.history.push('stat')
      return t.targetKey === f.rootKey
        ? { type: 'directory', version: 'dir' }
        : { type: f.kind ?? 'file', size: f.size ?? f.bytes.length, version: f.version }
    },
    async readByteRange(target, range, signal) {
      assert.equal(signal, f.controller.signal)
      assert.equal(target.targetKey, f.key)
      f.ranges.push(range)
      if (f.denied) throw Error('sensitive OS report /not/for/output')
      const result = Buffer.from(f.bytes.subarray(range.offset, range.offset + range.length))
      await f.during?.()
      return result
    },
  }
  const ctx = {
    fs,
    workingDirectory: { get: () => f.cwd, host: () => (f.local ? undefined : { id: 'remote' }) },
  }
  f.exec = { agent: { session: f.session }, signal: f.controller.signal }
  f.ctx = ctx
  f.reader = createReader(ctx, { now: () => f.time })
  f.read = (args = {}, exec = f.exec) => f.reader.read({ file_path, max_bytes: 4, ...args }, exec)
  return f
}

async function fails(promise, code) {
  await assert.rejects(promise, (error) => {
    assert.equal(error.code, code)
    assert.doesNotMatch(error.message, /sensitive OS report|not\/for\/output/)
    return true
  })
}

async function collect(f, max_bytes) {
  const parts = []
  let end = 0
  let cursor
  do {
    const part = await f.read(cursor ? { cursor, max_bytes } : { max_bytes })
    assert.equal(part.start, end)
    assert.equal(part.total, f.bytes.length)
    assert.equal(part.done, part.end === part.total)
    assert.equal(part.next_cursor === '', part.done)
    assert.equal(part.end - part.start, Buffer.byteLength(part.text))
    assert.ok(part.end - part.start <= max_bytes)
    assert.ok(part.end > part.start || part.done)
    assert.equal(
      new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(
        f.bytes.subarray(part.start, part.end),
      ),
      part.text,
    )
    assert.deepEqual(Object.keys(part).sort(), ['done', 'end', 'next_cursor', 'start', 'text', 'total'])
    parts.push(Buffer.from(part.text))
    end = part.end
    cursor = part.next_cursor
  } while (cursor)
  assert.deepEqual(Buffer.concat(parts), f.bytes)
  assert.equal(f.ranges.length, parts.length)
}

test('the two-page demo resumes exactly at its four-byte boundary marker', async () => {
  const input = await readFile(new URL('../examples/long-line.json', import.meta.url))
  const f = setup(input)
  const a = await f.reader.read({ file_path }, f.exec)
  assert.equal(a.end, 4095)
  assert.equal(a.done, false)
  const b = await f.reader.read({ file_path, cursor: a.next_cursor }, f.exec)
  assert.equal(b.start, a.end)
  assert.match(b.text, /^🧭 续读成功 · END/u)
  assert.equal(b.done, true)
  assert.deepEqual(Buffer.from(a.text + b.text), input)
  assert.equal(JSON.parse(a.text + b.text).ok, true)
})

test('mixed UTF-8 with changing budgets always makes progress without losing bytes', async () => {
  const alphabet = Array.from('Aé中文🔭🪐👩‍🔬e\u0301\ufeff\r\n\t')
  let seed = 240526
  function pick(n) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed % n
  }
  for (let i = 0; i < 100; i++) {
    const value = Array.from({ length: pick(350) }, () => alphabet[pick(alphabet.length)]).join('')
    const f = setup(value)
    let start = 0
    let cursor
    let result = ''
    do {
      const max_bytes = 4 + pick(61)
      const piece = await f.read({ max_bytes, cursor })
      assert.equal(piece.start, start)
      assert.equal(piece.end - start, Buffer.byteLength(piece.text))
      assert.ok(piece.end <= start + max_bytes)
      assert.ok(piece.end > start || piece.done)
      assert.equal(piece.done, piece.end === f.bytes.length)
      result += piece.text
      cursor = piece.next_cursor
      start = piece.end
    } while (cursor)
    assert.equal(result, value)
  }
})

test('Cordis may return a fresh service proxy on every access within one activation', async () => {
  const f = setup()
  const host = {
    get fs() {
      return new Proxy(f.ctx.fs, {})
    },
    get workingDirectory() {
      return new Proxy(f.ctx.workingDirectory, {})
    },
  }
  assert.notEqual(host.fs, host.fs)
  const bound = createHostReader(host)
  const first = await bound.read({ file_path, max_bytes: 4 }, f.exec)
  const second = await bound.read({ file_path, cursor: first.next_cursor, max_bytes: 4 }, f.exec)
  assert.equal(second.start, 4)
  const replacement = createHostReader(host)
  await fails(replacement.read({ file_path, cursor: second.next_cursor }, f.exec), 'CURSOR')
  bound.dispose()
  await fails(bound.read({ file_path }, f.exec), 'CANCELLED')
})

test('one long JSON line, 1,999 ASCII bytes before emoji, with an intact ending', async () => {
  const s = '{"line":"' + 'a'.repeat(1990) + '🚀中文🙂'.repeat(1800) + 'END"}'
  assert.equal(s.indexOf('🚀'), 1999)
  assert.doesNotThrow(() => JSON.parse(s))
  const f = setup(s)
  await collect(f, 2000)
  assert.equal(f.ranges[1].offset, 1999)
})
test('BOM, CRLF, no final newline, combining marks and 1-4 byte code points', async () => {
  for (const size of [4, 5, 6, 7, 8, 9, 13, 64, 4096, 16384]) {
    for (const s of [
      '',
      '\ufeffa\r\n中🙂e\u0301',
      '\r\n',
      'äλ👩‍💻尾部',
      'aaaa\ufeffbbb',
      '🌲'.repeat(6),
    ]) {
      await collect(setup(s), size)
    }
  }
})
test('default byte budget, no eager full-file read even for 5 GiB metadata', async () => {
  const f = setup('x'.repeat(6000))
  f.size = 5 * 1024 ** 3
  const part = await f.reader.read({ file_path }, f.exec)
  assert.equal(part.end, 4096)
  assert.deepEqual(f.ranges, [{ offset: 0, length: 4096 }])
  assert.equal(part.done, false)
  assert.ok(part.next_cursor && !part.next_cursor.includes('sample'))
})
test('empty file still asks the host to verify access', async () => {
  const f = setup('')
  const result = await f.read()
  assert.deepEqual(f.ranges, [{ offset: 0, length: 1 }])
  assert.deepEqual(result, { text: '', start: 0, end: 0, total: 0, done: true, next_cursor: '' })
})
test('rejects invalid encoding, surrogate encodings, overlong encodings, NUL and truncated EOF', async () => {
  for (const data of [
    [65, 0],
    [0xff],
    [0xe4, 0xb8],
    [0xc0, 0x80],
    [0xed, 0xa0, 0x80],
    [65, 65, 0xf5, 0x80, 0x81, 0x82],
  ]) {
    await fails(setup(data).read(), 'NOT_TEXT')
  }
  const f = setup([97, 98, 99, 100, 0xe4, 0xb8])
  const a = await f.read()
  await fails(f.read({ cursor: a.next_cursor }), 'NOT_TEXT')
})
test('rejects unsafe and ambiguous paths before any I/O', async () => {
  for (const path of [
    '',
    ' ',
    '/',
    '/windows',
    'D:/x',
    'c:doc',
    '\\\\host\\x',
    '~/.x',
    '../x',
    'a/../b',
    'x:ads',
    'a//b',
    'a\u0000b',
    'x/./f',
    'file:///xx',
    'aux.txt',
    'x/con',
    'x.',
    'foo /a',
    'a/b/',
    'x\nfile',
    'bad\ud800',
    'x'.repeat(4097),
  ]) {
    const f = setup()
    await fails(f.read({ file_path: path }), 'PATH')
    assert.equal(f.history.length, 0)
  }
})
test('a Windows relative path and a ./ prefix denote the same file', async () => {
  const f = setup()
  const part = await f.read({ file_path: '.\\data\\sample.json' })
  assert.equal((await f.read({ cursor: part.next_cursor })).start, 4)
})
test('invalid budgets, arguments or forged cursors cannot initiate reads', async () => {
  const f = setup()
  for (const n of [0, -1, 1, 2, 3, 4.1, '4', 16385, NaN, Infinity, null])
    await fails(f.read({ max_bytes: n }), 'INPUT')
  for (const extra of [{ offset: 3 }, { host: 'r' }, { overwrite: true }, { lang: 'zh-CN' }])
    await fails(f.read(extra), 'INPUT')
  for (const token of ['', null, 'x', '0'.repeat(500)]) await fails(f.read({ cursor: token }), 'CURSOR')
  assert.equal(f.ranges.length, 0)
})
test('unbound context, remote session, nonlocal execution host, missing provider fail closed', async () => {
  const f = setup()
  await fails(f.read({}, { signal: f.exec.signal }), 'WORKSPACE')
  await fails(f.read({}, { ...f.exec, host: { id: 'ssh' } }), 'WORKSPACE')
  f.local = false
  await fails(f.read(), 'WORKSPACE')
  f.local = true
  delete f.session.header.cwd
  await fails(f.read(), 'WORKSPACE')
  f.session.header.cwd = f.root
  f.ctx.fs.contains = undefined
  await fails(f.read(), 'WORKSPACE')
  assert.equal(f.ranges.length, 0)
})
test('reject links at every level, outside targets and nonregular or missing files', async () => {
  for (const k of ['/project', 'data', file_path]) {
    const f = setup()
    f.links.add(k)
    await fails(f.read(), 'PATH')
    assert.equal(f.ranges.length, 0)
  }
  for (const change of [
    { outside: true },
    { kind: 'other' },
    { kind: 'directory' },
    { absent: true },
    { version: '' },
    { size: -1 },
    { size: 2 ** 54 },
  ]) {
    const f = Object.assign(setup(), change)
    await assert.rejects(f.read())
    assert.equal(f.ranges.length, 0)
  }
})
test('wrong file, session clone, other agent, consumed, expired and evicted cursors', async () => {
  const f = setup()
  const { next_cursor: cursor } = await f.read()
  await fails(f.read({ file_path: 'data/new.json', cursor }), 'CURSOR')
  for (const agent of [{ session: { ...f.session } }, { session: f.session }]) {
    await fails(f.read({ cursor }, { ...f.exec, agent }), 'CURSOR')
  }
  assert.equal(f.ranges.length, 1)
  const b = await f.read({ cursor })
  await fails(f.read({ cursor }), 'CURSOR')
  f.time += 600001
  await fails(f.read({ cursor: b.next_cursor }), 'CURSOR')
  const first = await f.read()
  for (let i = 0; i < 16; i++) await f.read()
  await fails(f.read({ cursor: first.next_cursor }), 'CURSOR')
})
test('version, identity, size, current root and provider checked for every continuation', async () => {
  for (const change of [
    { version: 'r2' },
    { key: 'f2' },
    { size: 10 },
    { cwd: '/other' },
    { rootKey: 'newroot' },
    { provider: true },
  ]) {
    const f = setup()
    const a = await f.read()
    Object.assign(f, change)
    if (change.provider) f.ctx.fs = { ...f.ctx.fs }
    await fails(f.read({ cursor: a.next_cursor }), 'CHANGED')
    assert.equal(f.ranges.length, 1)
  }
})
test('rechecks permissions at each read and conceals OS details', async () => {
  const f = setup()
  const part = await f.read()
  f.denied = true
  await fails(f.read({ cursor: part.next_cursor }), 'ACCESS')
  assert.equal(f.ranges.length, 2)
  const other = setup()
  const a = await other.read()
  other.links.add('data')
  await fails(other.read({ cursor: a.next_cursor }), 'PATH')
  assert.equal(other.ranges.length, 1)
})
test('edits, root redirects, partial reads or a symlink introduced during a read return no contents', async () => {
  for (const change of [
    { version: 'r2' },
    { key: 'another' },
    { cwd: '/elsewhere' },
    { outside: true },
    { link: true },
  ]) {
    const f = setup()
    f.during = () => {
      Object.assign(f, change)
      if (change.link) f.links.add('data')
    }
    await assert.rejects(f.read())
  }
  const f = setup('X')
  f.size = 30
  await fails(f.read(), 'CHANGED')
})
test('pre-aborted or interrupted reads stop without publishing data', async () => {
  const f = setup()
  f.controller.abort()
  await fails(f.read(), 'CANCELLED')
  assert.equal(f.ranges.length, 0)
  const x = setup()
  x.during = () => x.controller.abort()
  await fails(x.read(), 'CANCELLED')
})
test('simultaneous reuse succeeds only once and disposal invalidates progress', async () => {
  const f = setup()
  const { next_cursor: cursor } = await f.read()
  const r = await Promise.allSettled([f.read({ cursor }), f.read({ cursor })])
  assert.equal(r.filter((x) => x.status === 'fulfilled').length, 1)
  assert.equal(r.find((x) => x.status === 'rejected').reason.code, 'CURSOR')
  f.reader.dispose()
  await assert.rejects(f.read())
})

import test from 'node:test'
import assert from 'node:assert/strict'
async function run(n, d, opt = {}) {
  const { execute } = await import('../tooling/workshop/kernel.js')
  const { solve } = await import('../tooling/workshop/' + n + '.js')
  return execute(solve, d, opt)
}
const statuses = (r) => r.rows.map((k) => k[0])
const user = (seq, text) =>
  JSON.stringify({ seq, type: 'user/message', data: { content: [{ type: 'text', text }] } })
test('110 | recover both sides of a broken record, preserving duplicates', async () => {
  const raw = Array.from({ length: 100 }, (_, i) =>
    i === 40 ? '{"error"' : user(i, '🧭 提问 ' + i),
  ).join('\n')
  const r = await run(110, raw)
  assert.equal(r.counts.recovered, 99)
  assert.equal(r.counts.invalid, 1)
  assert.match(r.files['recovered.md'], /提问 39[\s\S]*41[\s\S]*提问 41/)
  const p = await run(
    110,
    [
      user(2, 'alpha'),
      user(2, 'beta'),
      JSON.stringify({
        seq: 3,
        type: 'assistant/message',
        data: {
          message: {
            content: [
              { type: 'thinking', text: 'hidden' },
              { type: 'text', text: 'omega' },
            ],
          },
        },
      }),
    ].join('\n'),
  )
  assert.equal(p.counts.duplicate, 1)
  assert.match(p.files['recovered.md'], /alpha[\s\S]*beta[\s\S]*omega/)
  assert.doesNotMatch(p.files['recovered.md'], /hidden/)
})
test('104 | compare independent restored bytes and reject unsafe paths', async () => {
  const input = {
    original: { a: 'AB', b: 'BC', c: 'DE' },
    backup: { a: 'AB', b: 'BD' },
    independent: true,
  }
  assert.deepEqual(statuses(await run(104, input)), ['verified', 'changed', 'missing'])
  for (const bad of ['../a', 'C:/b', 'a/../../b', 'a\\..\\b'])
    await assert.rejects(run(104, { ...input, backup: { [bad]: 'bad' } }))
  await assert.rejects(run(104, { ...input, independent: false }))
})
test('109 | relink by SHA-256 only', async () => {
  const digest = 'a'.repeat(64)
  const r = await run(109, {
    refs: [
      { name: 'p.png', sha256: digest },
      { name: 'x.png', sha256: 'b'.repeat(64) },
    ],
    assets: [{ name: 'x.png', sha256: digest }],
  })
  assert.deepEqual(statuses(r), ['matched', 'missing'])
  assert.match(r.files['links.json'], /x.png/)
})
test('113 | split by UTF-8 bytes without losing required items', async () => {
  const d = {
    budget: 180,
    items: Array.from({ length: 5 }, (_, i) => ({
      kind: 'must',
      text: '原文'.repeat(9) + i,
      source: 'L' + i,
    })),
  }
  const r = await run(113, d)
  assert.ok(Object.keys(r.files).length > 1)
  for (const v of Object.values(r.files)) assert.ok(Buffer.byteLength(v) <= 180)
  assert.match(Object.values(r.files).join(''), /L4/)
})
test('115 | no overwrite in a case insensitive move', async () => {
  const r = await run(115, {
    sources: [
      { root: 'A', files: { a: '1', X: '1', b: '1', c: '1' } },
      { root: 'B', files: { x: '1', a: '1' } },
    ],
    target: { b: '2' },
  })
  assert.deepEqual(statuses(r).sort(), ['collision', 'conflict', 'copy', 'same'])
  assert.deepEqual(
    JSON.parse(r.files['copy.json']).map((x) => x.path),
    ['c'],
  )
})
test('101 | key by package path, keep stale and duplicate separate', async () => {
  const rows = Array.from({ length: 100 }, (_, i) => ({
    url: 'https://github.com/example/tools/tree/main/packages/p' + i,
    tarball: 'v1',
  }))
  const r = await run(101, { expected: rows, actual: rows.slice(0, 63) })
  assert.equal(r.counts.missing, 37)
  const a = [...rows, rows[1]]
  a[0] = { ...a[0], tarball: 'v0' }
  const t = await run(101, { expected: rows, actual: a })
  assert.equal(t.counts.duplicate, 1)
  assert.equal(t.counts.stale, 1)
})
test('102 | independent targets, intersections, explicit prereleases only', async () => {
  const a = '0.3.0-rc.5',
    b = '0.4.0-rc.1',
    both = a + ' || ' + b
  const pkg = (name, version, dsh) => ({ name, version, engines: { dsh } })
  const r = await run(102, {
    hosts: [a, b],
    packages: [
      pkg('a', '1.9.0', both),
      pkg('a', '1.10.0', both),
      pkg('b', '1.0.0', a),
      pkg('b', '2.0.0', b),
      pkg('c', '1.0.0'),
      pkg('d', '1.0.0', '>=0.2.0'),
    ],
  })
  assert.deepEqual(statuses(r), ['common', 'split', 'unknown', 'blocked'])
  assert.match(r.rows[0][2], /1\.10\.0/)
})
test('103 | preserve user edits, remove retired presets, report divergence', async () => {
  const r = await run(103, {
    base: { a: 1, b: 2, c: 0 },
    mine: { a: 3, b: 2, c: 7 },
    next: { a: 1, c: 2, d: 5 },
  })
  assert.equal(r.counts.conflict, 1)
  assert.deepEqual(JSON.parse(r.files['candidate.json']), { a: 3, c: 7, d: 5 })
})
test('112 | repeated updates leave only unresolved items', async () => {
  const d = {
    updates: [
      { id: 'a', want: '2', loaded: '2' },
      { id: 'b', want: '2', loaded: '1', error: 'bundle-in-use', source: 'release' },
      { id: 'c', want: '2' },
    ],
  }
  assert.deepEqual(statuses(await run(112, d)), ['active', 'busy', 'unknown'])
  d.updates[1].loaded = '2'
  d.updates.push(d.updates[1])
  assert.deepEqual(statuses(await run(112, d)), ['active', 'active', 'unknown'])
})
test('111 | provider type and split surrogate, no guesses for missing caps', async () => {
  const skills = [
    { id: 'one', provider: {}, description: 'hello' },
    { id: 'two', provider: 'a', description: 'aa🟢' },
    { id: 'three', provider: 'b', description: 'a🟢' },
  ]
  assert.deepEqual(statuses(await run(111, { skills, limit: 3 })), ['invalid', 'split', 'verified'])
  assert.ok(!statuses(await run(111, { skills })).includes('split'))
})
test('114 | only confirmed pre-execution failure may be repeated', async () => {
  const events = ['ok', 'failed-before', 'failed-before', 'unknown', 'failed-before'].map(
    (status, i) => ({ id: 'job', at: String(i), status, sideEffect: i === 4 }),
  )
  events.push({ ...events[2], status: 'ok' })
  const planned = await run(114, { events })
  assert.equal(planned.counts.retry, 1)
  events.push({ ...events[1], status: 'ok' })
  assert.equal(JSON.parse((await run(114, { events })).files['retry.json']).length, 0)
})
test('120 | do not count telemetry duplicates or fabricate missing usage', async () => {
  const events = Array.from({ length: 368 }, (_, i) => ({
    id: String(i),
    session: 's',
    kind: 'aux',
    input: 'A',
    error: 'overflow',
    tokens: i ? 10 : null,
  }))
  const r = await run(120, { events: [...events, events[0], { ...events[2], id: 'B', error: '' }] })
  assert.equal(r.peak, 368)
  assert.equal(r.covered, 367)
  assert.equal(r.tokens, 3670)
})
test('105 | overlap of independent processes is not double counted', async () => {
  const r = await run(105, {
    servers: [
      { id: 'lab', start: 0, end: 5, description: 'x'.repeat(4096), deferred: 20 },
      { id: 'pub', start: 3, end: 8 },
      { id: 'none' },
    ],
  })
  assert.equal(r.seconds, 8)
  assert.equal(r.bytes, 4096)
  assert.equal(r.counts.unknown, 1)
})
test('119 | reserve and boundary conditions', async () => {
  const r = await run(119, { free: 20, reserve: 4, per: 6, planned: 3 })
  assert.deepEqual([r.capacity, r.gap], [2, 2])
  await assert.rejects(run(119, { free: 1, reserve: 0, per: 0, planned: 3 }))
})
test('118 | no attribution without matched base and content', async () => {
  const diff = [1, 2, 3].map((id) => ({
    id: String(id),
    path: 'a.js',
    base: 'rev1',
    patch: 'txt' + id,
  }))
  const evidence = [
    { ...diff[0], session: 'a' },
    { ...diff[1], session: 'a' },
    { ...diff[1], session: 'b' },
    { ...diff[2], session: 'b', base: 'rev0' },
  ]
  assert.deepEqual(statuses(await run(118, { diff, evidence })), ['assigned', 'overlap', 'unknown'])
})
test('116 | submodules differ from nested roots', async () => {
  const r = await run(116, {
    repos: [
      { path: 'a', pointer: 'a', type: 'submodule' },
      { path: 'b', pointer: 'a', type: 'submodule', head: 'b' },
      { path: 'c', type: 'nested' },
    ],
  })
  assert.deepEqual(statuses(r), ['uninitialized', 'mismatch', 'nested'])
})
test('117 | absence in results is not deletion', async () => {
  const paths = [
    { path: 'a', before: true, exists: false },
    { path: 'b', exists: true, rule: '.gitignore:8' },
    { path: 'c', exists: true, rule: '!c', found: true },
    { path: 'd', exists: true, tracked: true, rule: 'x' },
    { path: 'e' },
  ]
  assert.deepEqual(statuses(await run(117, { paths })), [
    'deleted',
    'ignored',
    'found',
    'unseen',
    'unknown',
  ])
})
test('106 | protect code and external URLs and make revisions idempotent', async () => {
  const raw =
    '[文](</D:/中文 A.md#x>)\n`[a](/D:/test)`\n~~~\n[a](/D:/test)\n~~~\n[web](https://x/a)'
  const r = await run(106, raw)
  assert.equal(r.counts.fixed, 1)
  assert.equal(r.files['revised.md'], raw.replace('</D:', '<D:'))
  assert.equal((await run(106, r.files['revised.md'])).rows.length, 0)
})
test('107 | exact line anchor, ambiguous match, removed text', async () => {
  const d = { path: 'a.md', text: 'a\nb\nc', from: 2, to: 2, current: 'x\n'.repeat(15) + 'a\nb\nc' }
  assert.equal((await run(107, d)).start, 17)
  assert.deepEqual(statuses(await run(107, { ...d, current: 'b\nb' })), ['ambiguous'])
  assert.deepEqual(statuses(await run(107, { ...d, current: 'B' })), ['missing'])
})
test('108 | plan batches from measured sizes, reject a single oversize item', async () => {
  const r = await run(108, { limit: 50, sizes: [10, 30, 25, 60] })
  assert.deepEqual(r.batches, [[0, 1], [2]])
  assert.equal(r.counts.blocked, 1)
})

test('106 | empty input cannot produce a blank deliverable', async () =>
  assert.rejects(run(106, '')))
test('118 | absence of a path is insufficient even with a patch', async () => {
  const d = { base: 'a', id: 'a', patch: '+' }
  assert.equal(
    (await run(118, { diff: [d], evidence: [{ ...d, session: 'S' }] })).counts.unknown,
    1,
  )
})
test('103 | executable or order-sensitive preferences require independent review', async () => {
  const d = { base: {}, mine: {}, next: { x: { script: 'run' }, order: ['b', 'a'] } }
  const r = await run(103, d)
  assert.equal(r.counts.review, 2)
  assert.deepEqual(JSON.parse(r.files['candidate.json']), {})
})
test('101 | mixed directories and package-only receipts', async () => {
  const expected = [
    { name: 'a', repository: { url: 'https://github.com/User/Test', directory: 'packages/a' } },
  ]
  const r = await run(101, { expected, actual: [{ name: 'a' }] })
  assert.equal(r.counts.present, 1)
})
test('109 | unknown names and checksums do not trigger links', async () => {
  const d = {
    refs: [{ name: 'lost', sha256: 'a'.repeat(64) }],
    assets: [{ name: 'lost', sha256: 'b'.repeat(64) }],
  }
  assert.equal((await run(109, d)).counts.missing, 1)
})
test('107 | explicitly select a validated hit, never an arbitrary position', async () => {
  const d = { path: 'p.md', from: 1, to: 1, text: 'a', current: 'a\nx\na', choice: 3 }
  assert.equal((await run(107, d)).start, 3)
  await assert.rejects(run(107, { ...d, choice: 2 }))
})
test('114 | blanks or unexpected result types cannot authorize a retry', async () => {
  assert.equal(
    (await run(114, { events: [{ id: ' ', at: '1', status: 'failed-before', sideEffect: false }] }))
      .counts.unknown,
    1,
  )
})

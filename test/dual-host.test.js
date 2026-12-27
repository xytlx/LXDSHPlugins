import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import panels from '../tooling/panels.json' with { type: 'json' }
import { catalog } from '../tooling/runtime/skill-catalog.js'
import { create as jobs } from '../packages/lx-job-departure/src/feature.js'
import { workspace } from '../tooling/runtime/workspace.js'

const hosts = '0.3.0-rc.5 || 0.4.0-rc.1'
const read = (name) => readFile(new URL('../' + name, import.meta.url), 'utf8')
test('publish a single build for the two verified prereleases, including every Host peer', async () => {
  const issues = []
  for (const p of panels) {
    const pkg = JSON.parse(await read('packages/' + p.id + '/package.json'))
    if (
      pkg.engines.dsh !== hosts ||
      pkg.version !== (p.version === '0.4.0' ? '0.4.0' : '0.3.0') ||
      !Object.entries(pkg.peerDependencies).every(
        ([name, range]) => !name.startsWith('@deepseek-ai/') || range === hosts,
      )
    )
      issues.push(p.id)
  }
  assert.deepEqual(issues, [])
})
test('front-end jobs are excluded until explicitly moved into the background', async () => {
  const candidate = { id: 'local', owner: 'mine', status: 'running', startedAt: 1, attached: true }
  const run = jobs({
    ctx: { jobs: { list: () => [candidate, { ...candidate, owner: 'other', id: 'hidden' }] } },
  })
  const req = { agent: { id: 'mine' } }
  const hidden = await run(req)
  assert.match(hidden.head[0], /No jobs/)
  assert.match(JSON.stringify(hidden.rows), /foreground/i)
  assert.match(JSON.stringify(hidden.rows), /前台/)
  candidate.attached = false
  const visible = await run(req)
  assert.match(visible.head[0], /1 active/)
  assert.doesNotMatch(JSON.stringify(visible), /hidden/)
  delete candidate.attached
  assert.match((await run(req)).head[0], /1 active/)
})
for (const when of ['resolve', 'list']) {
  test('skill metadata is withheld on a host change during ' + when, async () => {
    const agent = { session: {} }
    let remote,
      calls = 0
    const ctx = {
      workingDirectory: {
        host: () => remote,
        get: () => '/project',
        async ensure() {
          if (when === 'resolve') remote = { id: 'other' }
          return '/project'
        },
      },
      skills: {
        async list() {
          calls++
          remote = { id: 'other' }
          return [{ name: 'private' }]
        },
      },
    }
    await assert.rejects(catalog(ctx, agent, new AbortController().signal), /Check failed/)
    assert.equal(calls, when === 'resolve' ? 0 : 1)
  })
}
test('only the current local root can be used, never the historical cwd or a remote fallback', async () => {
  const session = { header: { cwd: '/original' } }
  let current = '/active',
    remote
  const seen = []
  const ctx = {
    workingDirectory: { get: () => current, host: () => remote },
    fs: {
      lstat: async (name, o) => {
        seen.push(o.cwd)
        return { type: name === o.cwd ? 'directory' : 'file' }
      },
      resolve: async (name) => ({ targetKey: name }),
      contains: () => true,
      stat: async () => ({ type: 'file', size: 1, version: '1' }),
      readByteRange: async () => {
        current = '/different'
        return Uint8Array.of(1)
      },
    },
  }
  const exec = { agent: { session }, signal: new AbortController().signal }
  await assert.rejects(workspace(ctx, exec).bytes('f'), /Check failed/)
  assert.deepEqual(seen.slice(0, 2), ['/active', '/active'])
  const count = seen.length
  remote = { id: 'remote', cwd: '/active' }
  await assert.rejects(workspace(ctx, exec).info('f'), /Check failed/)
  remote = undefined
  await assert.rejects(
    workspace(ctx, { ...exec, host: { id: 'unknown' } }).info('f'),
    /Check failed/,
  )
  assert.equal(seen.length, count)
})

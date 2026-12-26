import test from 'node:test'
import assert from 'node:assert/strict'
import { create } from '../packages/lx-root-clearance/src/feature.js'
import { run, text, io } from '../tooling/fixture-files.js'

test('Windows directory boundaries distinguish neighbors, children, exact and ancestor placement', async () => {
  const check = async (cwd, home, install = 'D:/Apps/Harness') =>
    text(
      await create({
        ctx: { workingDirectory: { get: () => cwd, host: () => undefined } },
        home,
        execFile: 'C:/Node/node.exe',
      })({ arg: install, agent: { session: { header: { cwd } } } }),
    )
  assert.match(await check('d:\\APPS\\Harness\\data', 'D:/Else'), /workspace.*inside/i)
  assert.match(await check('D:/Apps/Harness2', 'D:/Data'), /workspace.*separate/i)
  assert.match(await check('D:/Apps/Harness', 'D:/Apps/Harness/home'), /same folder/i)
  assert.match(await check('D:/Apps', 'D:/Else'), /workspace.*contains/i)
  assert.doesNotMatch(await check('D:/private/names/foo', 'D:/Else'), /private|names/i)
})
test('remote or missing facts do not receive a clean local verdict', async () => {
  const f = create({
    ctx: { workingDirectory: { host: () => ({ id: 'a' }) } },
    execFile: 'C:/node/node.exe',
  })
  const value = await f({ arg: '', agent: { session: { header: { cwd: 'C:/user' } } } })
  assert.match(text(value), /remote|unknown/i)
  assert.doesNotMatch(text(value), /separate/i)
})

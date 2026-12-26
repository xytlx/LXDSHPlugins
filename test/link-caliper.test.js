import test from 'node:test'
import assert from 'node:assert/strict'
import { create } from '../packages/lx-link-caliper/src/feature.js'
import { run, text, io } from '../tooling/fixture-files.js'

test('relative links, nested parentheses, code, missing targets and explicit line ranges', async () => {
  const body = [
    '[a](../space%20name.txt#L2)',
    '[b](report(may).md#L4)',
    '[c](missing.md)',
    '[d](/C:/bad.txt)',
    '[n](https://example.com)',
    '`[unrelated](ignored)`',
    '~~~',
    '[skip](no)',
    '~~~',
  ].join('\n')
  const { result, files } = await run(
    create,
    { 'docs/note.md': body, 'space name.txt': 'A\nB\n', 'docs/report(may).md': 'short' },
    'docs/note.md',
  )
  const en = text(result)
  assert.match(en, /1 valid/i)
  assert.match(en, /1 missing/i)
  assert.match(en, /line 2.*range/i)
  assert.match(en, /line 4.*drive/i)
  assert.doesNotMatch(en, /ignored|unrelated|https:\/\//)
  assert.deepEqual(
    files.reads.filter((x) => x === 'space name.txt'),
    ['space name.txt'],
  )
  assert.match(text(result, 1), /缺失/)
})
test('no link is fetched outside the root, unsupported forms are explicit', async () => {
  const { result, files } = await run(
    create,
    { 'r.md': '[x](../no)\n[a](#anchor)\n[d](%2e%2e%2fno)\n[n](file:///etc/passwd)\n[x](bad%ZZ)' },
    'r.md',
  )
  assert.deepEqual(files.reads, ['r.md'])
  assert.match(text(result), /outside|unsafe|blocked/i)
  assert.match(text(result), /invalid/i)
})

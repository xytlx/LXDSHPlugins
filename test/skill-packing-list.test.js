import test from 'node:test'
import assert from 'node:assert/strict'
import { create } from '../packages/lx-skill-packing-list/src/feature.js'
import { run, text, io } from '../tooling/fixture-files.js'

test('a skill source with missing script and description points to exact fixes', async () => {
  const base = '---\nname: sky-run\n---\nDo [one](scripts/do.js) and [two](references/help.md)\n'
  const { result } = await run(
    create,
    { 'sky-run/SKILL.md': base, 'sky-run/references/help.md': 'ok' },
    'sky-run/SKILL.md',
  )
  assert.match(text(result), /description/i)
  assert.match(text(result), /scripts\/do.js/)
  assert.doesNotMatch(text(result), /missing.*help.md/)
  const good = await run(
    create,
    {
      'sky-run/SKILL.md': base.replace(
        'name: sky-run',
        'name: sky-run\ndescription: >\n  A valid test.',
      ),
      'sky-run/scripts/do.js': 'throw Error()',
      'sky-run/references/help.md': 'ok',
    },
    'sky-run/SKILL.md',
  )
  assert.match(text(good.result), /0 issues/i)
  assert.deepEqual(good.files.reads, ['sky-run/SKILL.md'])
})
test('malformed headers, path escapes and empty front matter do not pass silently', async () => {
  const bad = await run(
    create,
    { 'SKILL.md': '---\nname: A\nname: b\ndescription: value: bad\n---\n[escape](../../key)' },
    'SKILL.md',
  )
  assert.match(text(bad.result), /duplicate/i)
  assert.match(text(bad.result), /outside|unsafe/i)
  assert.match(text((await run(create, { 'SKILL.md': '# broken' }, 'SKILL.md')).result), /front matter/i)
})

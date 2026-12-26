import assert from 'node:assert/strict'
import test from 'node:test'
import { create } from '../packages/lx-line-treaty/src/feature.js'
import { examine } from './support/examine.js'
const check = examine(create)
const analyze = (editor, git, file = 'a\r\nb\n') =>
  check({ 'run.cmd': file, '.editorconfig': editor, '.gitattributes': git }, 'run.cmd')
test('identifies conflicting last rules, reports definition lines and actual line endings', async () => {
  const [en, zh] = await analyze(
    'root = true\n[*]\nend_of_line=crlf\n[*.{cmd,bat}]\nend_of_line = lf\n',
    '* text=auto\n*.cmd text eol=crlf\n',
  )
  assert.match(en, /Rule conflict/)
  assert.match(en, /EditorConfig · LF · L5/)
  assert.match(en, /Git · CRLF · L2/)
  assert.match(zh, /混合换行/)
})
test('does not claim agreement after reset, unsupported syntax or explicit binary marking', async () => {
  for (const [ed, g] of [
    ['[*]\nend_of_line=lf', '* text eol=lf\n*.cmd -text'],
    ['[*.cmd]\nend_of_line=unset', '* text eol=lf'],
    ['[run.[a-z]*]\nend_of_line=lf', '* eol=lf'],
  ]) {
    const [en] = await analyze(ed, g)
    assert.match(en, /manual review/i)
    assert.doesNotMatch(en, /rules agree/i)
  }
  assert.match(
    (await analyze('[*.cmd]\nend_of_line=lf', '*.cmd text eol=lf', 'a\n'))[0],
    /Rules agree/,
  )
})
test('root anchors, recursive wildcards and Git reset follow source order', async () => {
  const source = {
    'src/part/run.cmd': 'A\r\n',
    '.editorconfig': '[*]\nend_of_line=lf\n[src/**/run.?md]\nend_of_line=crlf\n',
    ' .gitattributes': 'ignored',
    '.gitattributes': '/run.cmd text eol=lf\nsrc/**/run.cmd text eol=crlf',
  }
  assert.match((await check(source, 'src/part/run.cmd'))[0], /File follows both/)
  assert.match(
    (
      await check(
        { ...source, '.gitattributes': source['.gitattributes'] + '\n*.cmd !eol' },
        'src/part/run.cmd',
      )
    )[0],
    /Manual review/,
  )
})

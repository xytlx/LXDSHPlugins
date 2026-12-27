import test from 'node:test'
import assert from 'node:assert/strict'
import { create } from '../packages/lx-suite-outcome-diff/src/feature.js'
import { examine } from './support/examine.js'
const check = examine(create)
function suite(rows) {
  return (
    '<testsuites><testsuite name="unit">' +
    rows
      .map(
        ([n, tag]) =>
          '<testcase classname="C" name="' +
          n +
          '">' +
          (tag ? '<' + tag + ' message="PRIVATE"><![CDATA[PRIVATE]]></' + tag + '>' : '') +
          '</testcase>',
      )
      .join('') +
    '</testsuite></testsuites>'
  )
}
test('JUnit regression states identify duplicates and do not emit diagnostics', async () => {
  const a = suite([
    ['grew'],
    ['fixed', 'failure'],
    ['still', 'error'],
    ['skip'],
    ['gone'],
    ['dup'],
    ['dup'],
  ])
  const b = suite([
    ['grew', 'failure'],
    ['fixed'],
    ['still', 'error'],
    ['skip', 'skipped'],
    ['dup'],
  ])
  const [s, z] = await check({ a, b }, 'a | b')
  for (const re of [
    /grew.*new failure/,
    /fixed.*recovered/,
    /still.*persistent/,
    /skip.*skipped/,
    /gone.*missing/,
    /dup.*duplicate/,
  ])
    assert.match(s, re)
  assert.match(z, /新增失败/)
  await assert.rejects(check({ a, b: '<!DOCTYPE x><testsuite/>' }, 'a | b'))
})

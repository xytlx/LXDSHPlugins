import test from 'node:test'
import assert from 'node:assert/strict'
import { create } from '../packages/lx-table-intake/src/feature.js'
import { run, text, io } from '../tooling/fixture-files.js'

test('quoted commas, escaped quotes and embedded CRLF preserve physical line numbers', async () => {
  const source = 'id,value,VALUE,\r\n1,"secret, ""text""\r\npart two",5,\r\n2,=SUM(A1)\r\n3,-1,+3,20\r\n'
  const { result } = await run(create, { 'a.csv': source }, 'a.csv')
  const msg = text(result)
  assert.match(msg, /3 records/)
  assert.match(msg, /Duplicate header.*2.*3/)
  assert.match(msg, /Empty header.*4/)
  assert.match(msg, /Line 4.*2 fields.*expected 4/)
  assert.match(msg, /1 formula-like/)
  assert.doesNotMatch(msg, /secret|SUM|VALUE/)
  assert.match(text(result, 1), /第 4 行/)
})
test('detect delimited text and malformed records without data leakage', async () => {
  const ok = (await run(create, { data: 'a\tb\n1\t"Two, words"\n' }, 'data')).result
  assert.match(text(ok), /TSV.*2 columns/)
  assert.match(text(ok), /0 issues/)
  const broken = (await run(create, { x: 'a,b\nv,"unfinished\nrow' }, 'x')).result
  assert.match(text(broken), /Unclosed quote.*2/)
  const second = (await run(create, { x: 'a;b;z\n1;2;3' }, 'x')).result
  assert.match(text(second), /3 columns/)
  await assert.rejects(run(create, { a: '' }, 'a'))
})
test('ignore trailing line ending but report true blank rows and cells', async () => {
  const { result } = await run(create, { a: 'a,b\n\n,2\nx,\n' }, 'a')
  assert.match(text(result), /1 blank row/)
  assert.match(text(result), /2 empty cells/)
})

test('single quantities in the English report', async () => {
  const msg = text((await run(create, { data: 'a,b\n=1,\n' }, 'data')).result)
  assert.match(msg, /1 record · 1 issue\b/)
  assert.match(msg, /1 empty cell · 1 formula-like cell\b/)
})

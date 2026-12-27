import test from 'node:test'
import assert from 'node:assert/strict'
import { create } from '../packages/lx-review-coverage-map/src/feature.js'
import { examine } from './support/examine.js'
const check = examine(create)
test('ownerless overrides, last matching rule and unmatched paths remain visible', async () => {
  const p = ['src/a.ts', 'src/lib/x.ts', 'src/open/q.js', 'root.md', 'docs/a.txt']
    .map((x) => 'diff --git a/' + x + ' b/' + x + '\nnew file mode 100644')
    .join('\n')
  const r = '/src/ @default\n/src/lib/** @core @team/review\n/src/open/\n*.md @docs'
  const [s, z] = await check({ p, r }, 'r | p')
  for (const re of [
    /src\/a\.ts.*@default/,
    /lib\/x\.ts.*@core @team\/review/,
    /open\/q\.js.*cleared/,
    /root\.md.*@docs/,
    /docs\/a\.txt.*unmatched/,
  ])
    assert.match(s, re)
  assert.match(z, /清空/)
  const [unknown] = await check({ p, r: r + '\n!*.txt @unknown' }, 'r | p')
  assert.match(unknown, /unsupported.*5/i)
  await assert.rejects(check({ p: 'invalid', r }, 'r | p'))
})

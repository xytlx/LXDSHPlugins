import test from 'node:test'
import assert from 'node:assert/strict'
import { create } from '../packages/lx-heading-link-map/src/feature.js'
import { examine } from './support/examine.js'
const check = examine(create)
test('slug collisions and UTF-8 fragments share one namespace and valid links stay quiet', async () => {
  const f =
    '# Alpha\n## Alpha-1\n## Alpha\n### 中文\n[ok](#%E4%B8%AD%E6%96%87) [missing](#Alpha) [bad](#none)\n~~~\n# hidden\n~~~'
  const [s, z] = await check({ f }, 'f')
  assert.match(s, /\[Alpha\]\(#alpha-2\)/)
  assert.match(s, /\[中文\]\(#中文\)/u)
  assert.match(s, /2 broken/)
  assert.match(s, /#Alpha.*#alpha/)
  assert.doesNotMatch(s, /hidden/)
  assert.match(z, /重复|重名/)
  await assert.rejects(check({ f: 'plain' }, 'f'))
})
test('explicit IDs resembling previous generated anchors still become unique', async () => {
  const [s] = await check({ f: '# A\n# A\n# A-1\n# A' }, 'f')
  assert.match(s, /#a-1-1/)
  assert.match(s, /#a-2/)
})

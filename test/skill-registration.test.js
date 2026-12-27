import assert from 'node:assert/strict'
import test from 'node:test'
import panels from '../tooling/panels.json' with { type: 'json' }
test('all six skill packs register distinct, human-invoked instructions with the host', async () => {
  const content = new Set()
  for (const panel of panels.slice(75, 81)) {
    const { create } = await import('../packages/' + panel.id + '/src/feature.js')
    const skills = []
    const ctx = {
      skills: {
        register(def) {
          skills.push(def)
          return () => {}
        },
      },
    }
    create({ ctx })
    assert.equal(skills.length, 1)
    const [item] = skills
    assert.equal(item.source, 'runtime')
    assert.equal(item.name, panel.id)
    assert.equal(item.invocation.userInvocable, true)
    assert.equal(item.invocation.modelInvocable, false)
    assert.ok(item.content.includes('/' + panel.command))
    assert.match(item.content, /\p{Script=Han}/u)
    assert.ok(item.content.length > 350)
    content.add(item.content)
  }
  assert.equal(content.size, 6)
})

import { clean, expect, json, limited, MiB, parts, record } from './limits.js'
const groups = ['dependencies', 'devDependencies', 'peerDependencies', 'optionalDependencies']
function origin(version) {
  if (
    /^(?:git(?:\+[a-z]+)?:|git@|github:|gitlab:|bitbucket:|[\w.-]+\/[\w.-]+(?:#|$))/iu.test(version)
  )
    return 'git'
  if (/^(?:file:|link:|\.{0,2}\/|[a-z]:[\\/])/iu.test(version)) return 'local'
  if (/^https?:/iu.test(version)) return 'URL'
  if (version.startsWith('workspace:')) return 'workspace'
  if (version.startsWith('npm:')) return 'alias'
  if (version.includes(':')) return 'other'
  return 'registry'
}
function parse(raw) {
  const doc = json(raw)
  expect(record(doc))
  const dependencies = new Map(),
    scripts = new Map()
  for (const key of [...groups, 'scripts']) {
    if (!Object.hasOwn(doc, key)) continue
    const section = doc[key]
    expect(
      record(section),
      'Use an object for dependency and script sections.',
      '依赖和脚本分组需要使用对象。',
    )
    for (const [name, spec] of Object.entries(section)) {
      expect(typeof spec === 'string' && name.length <= 256 && name.trim())
      if (key === 'scripts') scripts.set(name, spec)
      else {
        const entries = dependencies.get(name) ?? []
        entries.push({ key, spec })
        dependencies.set(name, entries)
      }
    }
  }
  return { dependencies, scripts }
}
export function create() {
  return async ({ files, arg }) => {
    const [a, b] = parts(arg, 2)
    const left = parse(await files.text(a, MiB)),
      right = parse(await files.text(b, MiB)),
      rows = []
    for (const k of ['dependencies', 'scripts']) {
      for (const key of new Set([...left[k].keys(), ...right[k].keys()])) {
        const old = left[k].get(key),
          next = right[k].get(key)
        if (JSON.stringify(old) === JSON.stringify(next)) continue
        const label =
          old === undefined
            ? ['added', '新增']
            : next === undefined
              ? ['removed', '移除']
              : ['changed', '变化']
        const prefix = k === 'scripts' ? ['Script', '脚本'] : ['Dependency', '依赖']
        const show = (g) => (g ? g.map((x) => x.key + ' (' + origin(x.spec) + ')').join(', ') : '∅')
        const detail = k === 'dependencies' ? ' · ' + show(old) + ' → ' + show(next) : ''
        rows.push([0, 1].map((i) => prefix[i] + ' · ' + clean(key) + ' · ' + label[i] + detail))
      }
    }
    return limited([rows.length + ' manifest changes', rows.length + ' 项声明变化'], rows)
  }
}

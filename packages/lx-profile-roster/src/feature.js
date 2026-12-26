import { segments, problem, report } from './kit.js'
const validName = (v) =>
  typeof v === 'string' &&
  v.length <= 214 &&
  /^(?:@[a-z0-9][a-z0-9._-]*\/)?[a-z0-9][a-z0-9._-]*$/iu.test(v)
const bad = () =>
  problem(
    'Use a sanitized profile package.json with dsh.profile.bundles and dependencies.',
    '请用含 dsh.profile.bundles 与 dependencies 的脱敏 package.json 副本。',
  )
async function profile(files, path) {
  const content = await files.text(path, 1024 * 1024)
  let json
  try {
    json = JSON.parse(content)
  } catch {
    bad()
  }
  const selected = json?.dsh?.profile?.bundles,
    deps = json?.dependencies
  if (!Array.isArray(selected) || !deps || Array.isArray(deps) || typeof deps !== 'object') bad()
  const dep = Object.keys(deps)
  if (
    selected.length > 3000 ||
    dep.length > 5000 ||
    !selected.every(validName) ||
    !dep.every(validName)
  )
    bad()
  const seen = new Set(),
    dupes = new Set()
  for (const x of selected) {
    if (seen.has(x)) dupes.add(x)
    seen.add(x)
  }
  return { seen, dupes, orphans: [...seen].filter((x) => !Object.hasOwn(deps, x)) }
}
export function create() {
  return async ({ arg, files }) => {
    const [a, b] = segments(arg, 2)
    const first = await profile(files, a),
      last = b ? await profile(files, b) : null
    const rows = []
    const list = (tags, data) => {
      for (const x of data) rows.push(tags.map((v) => v + ' · ' + x))
    }
    if (last) {
      const old = [...first.seen].filter((k) => last.seen.has(k))
      const now = [...last.seen].filter((k) => first.seen.has(k))
      const mismatch = old.findIndex((s, i) => s !== now[i])
      if (mismatch !== -1) {
        const detail = ' · #' + (mismatch + 1) + ' · ' + old[mismatch] + ' → ' + now[mismatch]
        rows.push(['Order changed among shared entries' + detail, '共同项顺序变化' + detail])
      }
      list(
        ['Added', '新增'],
        [...last.seen].filter((x) => !first.seen.has(x)),
      )
      list(
        ['Removed', '移除'],
        [...first.seen].filter((x) => !last.seen.has(x)),
      )
    }
    for (const [profile, prefix] of [
      [first, 'A'],
      [last, 'B'],
    ]) {
      if (!profile) continue
      list([prefix + ' · duplicate', prefix + ' · 重复'], profile.dupes)
      list([prefix + ' · dependency not listed', prefix + ' · 未列依赖'], profile.orphans)
    }
    const qty = first.seen.size + (last ? ' → ' + last.seen.size : '')
    const detail =
      rows.length > 18
        ? rows.slice(0, 18).concat([['More entries omitted.', '其余条目已省略。']])
        : rows
    return report(
      [
        'Selected ' + qty + ' · review ' + rows.length,
        '选中 ' + qty + ' · 需核对 ' + rows.length + ' 项',
      ],
      [
        [
          'Built-in bundles may need no dependency entry. Values and download locations are never shown.',
          '内置包可能无需单列依赖。不展示依赖值或下载位置。',
        ],
        ...detail,
      ],
    )
  }
}

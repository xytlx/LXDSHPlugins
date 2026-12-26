import { quantity, clean, problem, report } from './kit.js'

function versionOrder(a, b) {
  const semver = /^(?:v)?(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-([\w.-]+))?(?:\+[\w.-]+)?$/u
  const left = semver.exec(a),
    right = semver.exec(b)
  if (!left || !right) return 0
  const compare = (x, y) => (x === y ? 0 : x > y ? 1 : -1)
  for (let i = 1; i <= 3; i++) {
    const diff = compare(BigInt(left[i]), BigInt(right[i]))
    if (diff) return diff
  }
  if (!left[4] || !right[4]) return compare(!left[4], !right[4])
  const xs = left[4].split('.'),
    ys = right[4].split('.')
  for (let i = 0; i < Math.min(xs.length, ys.length); i++) {
    if (xs[i] === ys[i]) continue
    const xn = /^\d+$/u.test(xs[i]),
      yn = /^\d+$/u.test(ys[i])
    return xn && yn
      ? compare(BigInt(xs[i]), BigInt(ys[i]))
      : xn !== yn
        ? compare(!xn, !yn)
        : compare(xs[i], ys[i])
  }
  return compare(xs.length, ys.length)
}
const valid = (row) =>
  row &&
  typeof row.name === 'string' &&
  row.name.length <= 214 &&
  typeof row.version === 'string' &&
  row.version.length <= 128 &&
  typeof row.enabled === 'boolean'

export function create({ ctx, storage }) {
  let temp
  async function save(data) {
    let saved = false
    try {
      saved = await storage?.write(data)
    } catch {
      /* report volatile status */
    }
    temp = saved ? undefined : data
    return saved
  }
  return async ({ op }) => {
    if (op === 'clear') {
      const saved = await save(null)
      return report(
        saved
          ? ['Baseline cleared. Save again before an upgrade.', '基线已清除。升级前可重新保存。']
          : [
              'Cleared in memory only. Check local storage for a previous baseline.',
              '本次仅清除内存记录，请检查本地存储中的旧基线。',
            ],
      )
    }
    if (!ctx.pluginManager?.listBundles)
      problem(
        'Plugin inventory unavailable. Check the Host profile.',
        '无法读取插件清单，请检查宿主配置。',
      )
    const bundles = await ctx.pluginManager.listBundles()
    if (!Array.isArray(bundles) || bundles.length > 2000)
      problem('No reliable inventory. Check the profile.', '插件清单不可用或超过 2000 项。')
    const list = bundles
      .filter(
        (r) =>
          r.installed ||
          r.enabled ||
          r.availability === 'installation' ||
          (r.availability === undefined && r.version !== undefined),
      )
      .map(({ name, version, enabled }) => ({ name, version: version ?? '?', enabled }))
    if (!list.every(valid) || new Set(list.map((r) => r.name)).size !== list.length)
      problem(
        'Invalid or duplicate plugin identifiers. Inspect the plugin list.',
        '存在异常或重复的插件标识，请先核对插件列表。',
      )
    if (op === 'save') {
      const ok = await save(list)
      return report(
        [
          'Baseline saved · ' + quantity(list.length, 'package'),
          '已保存基线 · ' + list.length + ' 个插件',
        ],
        [
          ok
            ? ['Compare after upgrading.', '升级后点击「核对」。']
            : [
                'In memory only. Reopening DSH will lose this copy.',
                '仅在内存中生效，重启后此份基线失效。',
              ],
        ],
      )
    }
    const prior = temp !== undefined ? temp : storage?.read()
    if (!Array.isArray(prior) || prior.length > 2000 || !prior.every(valid))
      return report(
        ['Save a baseline before comparing.', '请先保存版本基线。'],
        [[list.length + ' installed now.', '当前已安装 ' + list.length + ' 个插件。']],
      )
    const old = new Map(prior.map((row) => [row.name, row])),
      items = []
    const add = (en, zh, id) => items.push([en + ' · ' + id, zh + ' · ' + id])
    for (const row of list) {
      const prev = old.get(row.name)
      const id = clean(row.name, 214)
      if (!prev) {
        add('Added', '新增', id)
        continue
      }
      old.delete(row.name)
      if (row.version !== prev.version) {
        const order = versionOrder(row.version, prev.version)
        add(
          order < 0 ? 'Downgrade' : order > 0 ? 'Upgrade' : 'Version changed',
          order < 0 ? '降级' : order > 0 ? '升级' : '版本变化',
          id + '  ' + clean(prev.version) + ' → ' + clean(row.version),
        )
      }
      if (row.enabled !== prev.enabled)
        add(row.enabled ? 'Enabled' : 'Disabled', row.enabled ? '已启用' : '已禁用', id)
    }
    for (const key of old.keys()) add('Removed', '移除', clean(key, 214))
    if (items.length > 20) items.push(['Only the first 20 changes are shown.', '仅列出前 20 项变化。'])
    const n = items.length > 21 ? items.length - 1 : items.length
    return report(
      [
        quantity(n, 'change') + ' · ' + quantity(list.length, 'package'),
        n + ' 处变化 · ' + list.length + ' 个插件',
      ],
      items.length > 20
        ? [...items.slice(0, 20), items.at(-1)]
        : items.length
          ? items
          : [['No version or enabled-state changes.', '未发现版本或启用状态变化。']],
    )
  }
}

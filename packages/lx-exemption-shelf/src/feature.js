import { report } from './kit.js'
const version = (s) =>
  typeof s === 'string' &&
  s.length <= 80 &&
  /^\d+\.\d+\.\d+(?:-[a-zA-Z0-9.-]+)?(?:\+[a-zA-Z0-9.-]+)?$/u.test(s)
export function create({ ctx }) {
  return async ({ signal }) => {
    const manager = ctx.pluginManager
    const unavailable = () =>
      report(['Plugin version inventory unavailable.', '版本豁免清单不可用。'])
    if (!manager?.listVersionExemptions || !manager.listBundles) return unavailable()
    const data = await manager.listVersionExemptions()
    const all = await manager.listBundles()
    signal.throwIfAborted()
    if (
      !data?.exemptions ||
      Array.isArray(data.exemptions) ||
      typeof data.exemptions !== 'object' ||
      !Array.isArray(data.warnings) ||
      !Array.isArray(all)
    )
      return unavailable()
    const registry = new Map(all.map((x) => [x.name, x]))
    const rows = []
    let exact = 0,
      changed = 0,
      absent = 0,
      invalid = 0
    const warnings = data.warnings.length
    for (const [key, hosts] of Object.entries(data.exemptions)) {
      const at = key.lastIndexOf('@'),
        name = key.slice(0, at),
        ver = key.slice(at + 1)
      if (
        at <= 0 ||
        name.length > 214 ||
        !/^(?:@[a-z0-9._-]+\/)?[a-z0-9._-]+$/iu.test(name) ||
        !version(ver) ||
        !Array.isArray(hosts) ||
        !hosts.length
      ) {
        invalid++
        continue
      }
      const bundle = registry.get(name)
      for (const runtime of new Set(hosts)) {
        if (!version(runtime)) {
          invalid++
          continue
        }
        const tag = key + ' · DSH ' + runtime + ' · '
        let status
        if (!bundle || bundle.availability === 'missing') {
          status = ['absent', '未见安装']
          absent++
        } else if (!version(bundle.version)) {
          invalid++
          status = ['version unknown', '版本未知']
        } else if (bundle.version === ver) {
          status = ['exact version', '包版本吻合']
          exact++
        } else {
          status = ['installed ' + bundle.version, '当前安装 ' + bundle.version]
          changed++
        }
        if (rows.length < 16) rows.push(status.map((s) => tag + s))
      }
    }
    if (!rows.length && !invalid && !warnings)
      return report(
        ['No version exemptions in this profile.', '当前配置没有版本豁免。'],
        [['Installed versions were not changed.', '未更改已安装版本。']],
      )
    rows.unshift([
      'Warnings ' + warnings + ' · invalid ' + invalid + ' · first 16 pairs',
      '警告 ' + warnings + ' · 异常 ' + invalid + ' · 最多显示 16 对',
    ])
    rows.push([
      'A matching package version does not prove Host compatibility.',
      '包版本相同不能证明与当前宿主兼容。',
    ])
    return report(
      [
        exact + ' exact · ' + changed + ' changed · ' + absent + ' absent',
        '吻合 ' + exact + ' · 版本变化 ' + changed + ' · 未见安装 ' + absent,
      ],
      rows,
    )
  }
}

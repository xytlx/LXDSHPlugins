import { clean, report } from './kit.js'
function canonical(raw) {
  if (typeof raw !== 'string' || !raw || /[\x00-\x1f]/u.test(raw)) return
  if (/^[a-z]:[\\/]/iu.test(raw))
    return raw[0].toUpperCase() + ':/' + raw.slice(3).replaceAll('\\', '/').replace(/\/+$/u, '')
  if (/^\\\\[^\\]/u.test(raw)) return raw.replaceAll('\\', '/').replace(/\/+$/u, '')
  if (raw.startsWith('/')) return raw === '/' ? raw : raw.replace(/\/+$/u, '')
}
const leaf = (s) => (s ? clean(s.split('/').at(-1) || s, 90) : '—')
export function create({ ctx }) {
  return async ({ agent }) => {
    const session = agent?.session
    const unavailable = () =>
      report(['Host unknown · verify the session first', '主机未知 · 请先确认会话与目录服务'])
    if (!session) return unavailable()
    const original = canonical(session.header?.cwd)
    let current, remote
    try {
      current = canonical(ctx.workingDirectory.get(session))
      remote = ctx.workingDirectory.host(session)
    } catch {
      return unavailable()
    }
    if (
      remote !== undefined &&
      (!remote || typeof remote.id !== 'string' || !remote.id || !canonical(remote.cwd))
    )
      return unavailable()
    const target = remote ? canonical(remote.cwd) : current
    const status =
      !original || !target
        ? ['original or target unknown', '原始或目标目录未知']
        : target === original
          ? ['folder matches', '目录一致']
          : ['folder differs', '目录有变化']
    const rows = [
      ['Original project · ' + leaf(original), '起始项目 · ' + leaf(original)],
      ['Current workspace · ' + leaf(current), '当前工作区 · ' + leaf(current)],
      ['Execution folder · ' + leaf(target), '执行目录 · ' + leaf(target)],
    ]
    if (current && original && current !== original)
      rows.push([
        'The working folder has changed since the session opened.',
        '当前工作目录与会话起始目录不同。',
      ])
    if (remote)
      rows.push(['Confirm remote path mappings before running tools.', '运行工具前请核对远端路径映射。'])
    rows.push([
      'Compared path strings. Only final names are shown.',
      '按完整路径文本核对，仅显示末级名称。',
    ])
    return report(
      [
        (remote ? 'Remote host' : 'Local host') + ' · ' + status[0],
        (remote ? '远端主机' : '本地主机') + ' · ' + status[1],
      ],
      rows,
    )
  }
}

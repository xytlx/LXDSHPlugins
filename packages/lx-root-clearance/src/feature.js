import { posix, win32 } from 'node:path'
import { problem, report } from './kit.js'

function format(p) {
  if (typeof p !== 'string' || /[\u0000-\u001f]/u.test(p)) return
  if (/^[a-z]:[\\/]/iu.test(p))
    return [
      'win',
      win32
        .normalize(p)
        .replace(/[\\/]+$/u, '')
        .toLowerCase(),
    ]
  if (/^\/(?!\/)/u.test(p)) return ['posix', posix.normalize(p).replace(/\/+$/u, '')]
}
function relation(a, b) {
  const target = format(a),
    base = format(b)
  if (!target || !base || target[0] !== base[0]) return ['unknown', '无法确认']
  const sep = target[0] === 'win' ? '\\' : '/'
  const x = target[1],
    y = base[1]
  if (x === y) return ['same folder', '同一目录']
  if (x.startsWith(y + sep)) return ['inside installation', '位于安装目录内']
  if (y.startsWith(x + sep)) return ['contains installation', '包含安装目录']
  return ['separate path', '路径分离']
}

export function create({ ctx, execFile, home }) {
  return async ({ arg = '', agent }) => {
    const wd = ctx.workingDirectory
    const session = agent?.session
    if (!wd || !session?.header?.cwd || wd.host(session) !== undefined)
      return report([
        'Remote or unknown folder. Check on the installation host.',
        '远程或未知目录，请在安装主机上核对。',
      ])
    const dir = wd.get(session)
    const explicit = arg.trim().replace(/^"(.+)"$/u, '$1')
    const guessed = /[\\/]DeepSeek Harness(?:\.exe)?$/iu.test(execFile || '')
      ? win32.dirname(execFile)
      : undefined
    const root = explicit || guessed
    if (explicit && !format(explicit))
      problem('Enter an absolute installation folder.', '请输入安装目录的绝对路径。')
    if (!root)
      return report([
        'Unknown install folder. Enter the absolute path to check.',
        '无法自动确认安装目录，请输入绝对路径后检查。',
      ])
    const workspace = relation(dir, root),
      data = relation(home, root)
    const danger = [workspace, data].some((pair) =>
      ['same folder', 'inside installation'].includes(pair[0]),
    )
    const rows = [
      ['Workspace · ' + workspace[0], '工作区 · ' + workspace[1]],
      ['DSH_HOME · ' + data[0], 'DSH_HOME · ' + data[1]],
      explicit
        ? ['Compared with the folder you entered.', '已按你指定的目录检查。']
        : [
            'Using the desktop executable location. Confirm the installation folder.',
            '依据桌面程序位置推断，请核对安装目录。',
          ],
      danger
        ? [
            'Before updating, back up to a separate location and verify your copy.',
            '更新前请将数据备份到安装目录外，核对副本后再继续。',
          ]
        : [
            'Path comparison only. Also check links, mounted locations and backups.',
            '仅核对路径关系。请另查目录联接、挂载和备份。',
          ],
    ]
    return report(
      danger
        ? ['Risk · user data overlaps installation', '发现风险 · 用户数据与安装目录重叠']
        : ['Folder relationship check', '目录关系核对'],
      rows,
    )
  }
}

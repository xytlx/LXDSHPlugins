import { clean, parts, limited } from './limits.js'
import { changes } from './changes.js'
export function create() {
  return async ({ files, arg }) => {
    const items = await changes(files, parts(arg, 1)[0]),
      rows = []
    for (const f of items) {
      const tags = []
      if (f.move) tags.push(f.move === 'rename' ? ['rename', '改名'] : ['copy', '复制'])
      const modes = [f.mode, f.oldMode, f.newMode]
      if (modes.includes('120000')) tags.push(['symlink', '符号链接'])
      if (modes.includes('160000')) tags.push(['submodule', '子模块'])
      if (f.oldMode || f.newMode) {
        const label = (f.oldMode ?? '∅') + ' → ' + (f.newMode ?? '∅')
        tags.push(['mode ' + label, '模式 ' + label])
        if (f.oldMode !== f.newMode && modes.includes('100755'))
          tags.push(['executable bit', '可执行位'])
      }
      if (f.binary) tags.push(['binary', '二进制'])
      if (!tags.length) continue
      const name =
        f.before && f.after && f.before !== f.after
          ? clean(f.before) + ' → ' + clean(f.after)
          : clean(f.name)
      rows.push([0, 1].map((i) => name + ' · ' + tags.map((t) => t[i]).join(' / ')))
    }
    return limited(
      [
        rows.length + ' metadata changes / ' + items.length + ' files',
        items.length + ' 个文件中有 ' + rows.length + ' 个含元数据改动',
      ],
      rows,
    )
  }
}

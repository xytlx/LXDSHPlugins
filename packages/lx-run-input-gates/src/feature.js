import { expect, clean, MiB, parts, report } from './limits.js'
import { table } from './tabular.js'
import { validateFile } from './kit.js'
export function create() {
  return async ({ files, arg, signal }) => {
    const list = (await table(files, parts(arg, 1)[0], MiB / 4, ['path', 'marker'])).objects()
    expect(list.length && list.length <= 24, 'Provide 1–24 checks.', '请提供 1 至 24 项条件。')
    let ready = 0
    const rows = []
    for (const [i, { path, marker }] of list.entries()) {
      signal.throwIfAborted()
      let label = '#' + (i + 1) + ' · '
      try {
        validateFile(path)
      } catch {
        rows.push([label + 'blocked path', label + '路径已拦截'])
        continue
      }
      label += clean(path) + ' · '
      let status
      try {
        const data = marker ? await files.text(path, MiB / 2) : await files.bytes(path, 1, true)
        if (!data.length) status = ['empty', '空文件']
        else if (marker && !data.includes(marker)) status = ['marker missing', '缺少标记']
        else {
          status = ['ready', '满足']
          ready++
        }
      } catch {
        signal.throwIfAborted()
        status = [
          'unavailable · check existence, access and size',
          '不可用 · 请检查文件是否存在、权限及大小',
        ]
      }
      rows.push(status.map((x) => label + x))
    }
    return report(
      [
        ready +
          '/' +
          rows.length +
          ' ready · ' +
          (ready === rows.length ? 'checks passed' : 'hold for review'),
        ready + '/' + rows.length + ' 项满足 · ' + (ready === rows.length ? '检查通过' : '待核对'),
      ],
      rows,
    )
  }
}

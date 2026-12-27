import { limited, MiB, parts } from './limits.js'
import { lines, escaped } from './markup.js'
export function create() {
  return async ({ files, arg }) => {
    const rows = []
    for (const { n, mask } of lines(await files.text(parts(arg, 1)[0], MiB))) {
      function hit(i, en, zh) {
        if (escaped(mask, i)) return
        const label = 'L' + n + ':' + (i + 1) + ' · '
        rows.push([label + en, label + zh])
      }
      for (const m of mask.matchAll(/<\/?[A-Za-z][\w-]*(?:\s+[^<>\n]{0,300})?\/?>/gu))
        hit(
          m.index,
          'Tag may be parsed as HTML. Escape < or use code.',
          '疑似 HTML 标签，可转义 < 或改用代码。',
        )
      for (const m of mask.matchAll(/(?:\*{1,2}|_{1,2})/gu)) {
        const i = m.index,
          prev = mask[i - 1] ?? '',
          next = mask[i + m[0].length] ?? ''
        if (
          (/\p{Script=Han}/u.test(prev) && /[\p{P}\p{S}]/u.test(next)) ||
          (/[\p{P}\p{S}]/u.test(prev) && /\p{Script=Han}/u.test(next))
        )
          hit(
            i,
            'Emphasis next to punctuation. Check spacing.',
            '强调符与中文标点相邻，请核对间距。',
          )
      }
      if (mask.endsWith('  ') && mask.trim())
        hit(mask.length - 2, 'Hard break from trailing spaces.', '行尾空格可能触发硬换行。')
    }
    return limited(
      [
        rows.length + ' locations to review · UTF-16 columns',
        rows.length + ' 处需复核 · 列按 UTF-16 计',
      ],
      rows,
    )
  }
}

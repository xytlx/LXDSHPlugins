import { catalog } from './skill-catalog.js'
import { distance } from './spelling.js'
import { report, problem, segments } from './kit.js'
const fields = [
  ['name', '名称'],
  ['description', '说明'],
  ['when to use', '适用情形'],
  ['similar name', '近似名称'],
]
const plain = (x) => (typeof x === 'string' ? x.slice(0, 2048).normalize('NFKC').toLowerCase() : '')
export function create({ ctx }) {
  return async ({ arg, agent, signal }) => {
    const [query, scope = 'all'] = segments(arg, 2)
    const terms = [...new Set(plain(query).split(/\s+/u))]
    if (!['user', 'model', 'all'].includes(scope) || terms.length > 6 || query.length > 128)
      problem(
        'Enter up to six words and optionally | user or | model.',
        '最多输入六个词，可在 | 之后指定 user 或 model。',
      )
    const list = await catalog(ctx, agent, signal)
    const hits = []
    for (const item of list) {
      const user = item.invocation?.userInvocable === true,
        model = item.invocation?.modelInvocable === true
      if (!(user || model) || (scope === 'user' && !user) || (scope === 'model' && !model)) continue
      const data = [item.name, plain(item.description), plain(item.whenToUse)]
      const indexes = terms.map((word) => {
        const direct = data.findIndex((x) => x.includes(word))
        if (direct >= 0) return direct
        if (word.length >= 4 && distance(word, data[0], 1) <= 1) return 3
        return -1
      })
      if (indexes.includes(-1)) continue
      const score = indexes.reduce((a, i) => a + i + 1, 0) - (item.name === plain(query) ? 2 : 0)
      const mode = user
        ? model
          ? ['user + model', '用户与模型']
          : ['user only', '仅用户']
        : ['model only', '仅模型']
      const rows = mode.map(
        (v, i) =>
          item.name + ' · ' + [...new Set(indexes)].map((n) => fields[n][i]).join(' / ') + ' · ' + v,
      )
      hits.push({ score, rows })
    }
    if (!hits.length)
      return report([
        'No matching skills. Try a shorter phrase or remove the filter.',
        '没有匹配的技能，请缩短查询词或移除筛选。',
      ])
    hits.sort((a, b) => a.score - b.score || a.rows[0].localeCompare(b.rows[0], 'en'))
    const rows = hits.slice(0, 15).map((x) => x.rows)
    rows.push([
      'Top 15 results. No skill was loaded or invoked.',
      '最多显示前 15 项，未加载或调用技能。',
    ])
    return report(['Matching skills · ' + hits.length, '匹配技能 · ' + hits.length], rows)
  }
}

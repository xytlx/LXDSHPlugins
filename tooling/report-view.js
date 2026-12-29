// These pure helpers and the client are serialized into each independently installable bundle.
export function readReport(def, content) {
  const headEnd = content.indexOf('\n')
  const line = headEnd < 0 ? content : content.slice(0, headEnd)
  const prefix = def.identity + ' · '
  const head = line.startsWith(prefix) ? line.slice(prefix.length) : line
  let rest = headEnd < 0 ? '' : content.slice(headEnd + 1),
    data = null
  if (def.copyData) {
    const m = /^(?:— Copyable data —|— 可复制数据 —)\n/mu.exec(rest)
    if (m) {
      data = rest.slice(m.index + m[0].length)
      rest = rest.slice(0, m.index).replace(/\n$/u, '')
    }
  }
  const notes = [],
    groups = [],
    bars = []
  const maxima = new Map()
  for (const s of rest ? rest.split('\n') : []) {
    const parts = s.split('\t')
    if (!def.dashboard || parts.length !== 4) {
      notes.push(s)
      continue
    }
    const [name, value, state, detail] = parts
    const [amount, ...suffix] = value.split(' ')
    const unit = suffix.join(' ').trim()
    const number = value === '—' ? null : amount ? Number(amount) : NaN
    if (!name || !state || (number !== null && (!Number.isFinite(number) || number < 0))) {
      notes.push(s)
      continue
    }
    if (!groups.includes(state)) groups.push(state)
    if (number !== null) maxima.set(unit, Math.max(maxima.get(unit) || 0, number))
    bars.push({ name, value, unit, state, detail, number, index: bars.length, raw: s })
  }
  for (const item of bars) {
    const max = item.unit === '%' ? 100 : maxima.get(item.unit) || 1
    item.width = item.number === null ? null : Math.min(100, (item.number / max) * 100)
  }
  return { head, notes, data, bars, groups }
}
export function selectRows(view, query, category) {
  const term = query.trim().toLowerCase()
  return view.bars.filter(
    (item) =>
      (category < 0 || item.state === view.groups[category]) &&
      item.raw.toLowerCase().includes(term),
  )
}
export function workbench(require, def) {
  const React = require('react')
  const h = React.createElement
  const labels = {
    title: def.title,
    hint: def.hint,
    intro: def.intro,
    detail: def.detail,
    limits: def.limits,
    run: def.action,
    copy: ['Copy report', '复制报告'],
    copied: ['Report copied', '报告已复制'],
    data: ['Copy data', '复制数据'],
    dataDone: ['Data copied', '数据已复制'],
    preview: ['Data preview', '数据预览'],
    blocked: [
      'Copy unavailable. Select the result text to copy it.',
      '无法复制，请手动选取结果文字。',
    ],
    unsaved: ['Preference not saved', '偏好未保存'],
    busy: ['Working…', '处理中…'],
    help: ['Help', '帮助'],
    back: ['Back to result', '返回结果'],
    close: ['Close', '关闭'],
    lang: ['Language', '语言'],
    report: ['Check result', '检查结果'],
    failed: ['Check the connection and try again.', '请检查连接后重试。'],
    example: ['Try example', '填入示例'],
    filter: ['Filter rows', '筛选条目'],
    status: ['Group', '分组'],
    all: ['All groups', '全部分组'],
    none: [
      'No matching rows. Clear the filter or try another group.',
      '未找到匹配项，请清空筛选或切换分组。',
    ],
    clear: ['Clear filters', '清空筛选'],
    filtered: ['Copy rows', '复制筛选结果'],
    rowsDone: ['Rows copied', '已复制筛选结果'],
    skill: ['Manual skill', '手动调用技能'],
    scope: ['Limits', '使用范围'],
    empty: [
      'No measurements yet. Run the check again after new activity.',
      '暂无测量值，请在产生新记录后重新检查。',
    ],
  }
  if (def.guide) labels.guide = def.guide.map((paragraphs) => paragraphs.join('\n'))
  const dict = {}
  for (const [k, v] of Object.entries(labels)) {
    dict[k + '.en'] = v[0]
    dict[k + '.zh'] = v[1]
  }
  return {
    inject: ['slots', 'remote', 'remote.commands', 'locale'],
    apply(ctx) {
      const feed = subscribeResults(def)
      ctx.on('command/executed', feed.emit)
      ctx.effect(() => ctx.locale.register(def.id, { en: dict, zh: dict }))
      function Dock({ lxSession, t }) {
        const [view, show] = React.useState(null),
          [input, fill] = React.useState(''),
          [help, toggle] = React.useState(false)
        const [notice, announce] = React.useState(''),
          [busy, lock] = React.useState(false)
        const [query, find] = React.useState(''),
          [category, group] = React.useState(-1),
          [open, expand] = React.useState(-1)
        const generation = React.useRef(0),
          body = React.useRef(null),
          field = React.useRef(null),
          position = React.useRef(0)
        function clear() {
          announce('')
          find('')
          group(-1)
          expand(-1)
        }
        function reset(data) {
          generation.current++
          clear()
          fill('')
          toggle(false)
          announce('')
          lock(false)
          position.current = 0
          show(data ? { ...data, session: lxSession } : null)
        }
        React.useEffect(() => {
          reset(null)
          const off = feed.listen(lxSession, reset)
          return () => {
            generation.current++
            off()
          }
        }, [lxSession])
        React.useEffect(() => {
          if (body.current) body.current.scrollTop = help ? 0 : position.current
        }, [view, help])
        if (!view || view.session !== lxSession) return null
        const { zh, content, error } = view
        const tr = (k) => t(k + (zh ? '.zh' : '.en'))
        const learn = help || view.help
        const selector = '[data-lx-panel="' + def.id + '"]'
        const btn = (name, click, opts = {}) =>
          h('button', { type: 'button', onClick: click, disabled: busy, ...opts }, name)
        async function issue(command) {
          const out = await ctx.remote.commands.execute(
            lxSession,
            '/' + def.command + ' ' + command,
            [],
          )
          if (!out.ok || !out.value?.result) throw Error('unavailable')
          return present(def, out.value.result)
        }
        async function run(command, language) {
          if (busy) return
          const key = ++generation.current
          lock(true)
          announce('')
          if (!help) position.current = language ? body.current?.scrollTop || 0 : 0
          try {
            let next = await issue(command)
            if (key !== generation.current) return
            if (language && !next.error) {
              if (/未保存|could not be saved/iu.test(next.content))
                announce(t('unsaved.' + (command === 'zh-CN' ? 'zh' : 'en')))
              next = await issue(view.help ? 'help' : 'show')
            }
            if (key !== generation.current) return
            show({ ...next, session: lxSession })
            if (!language) {
              toggle(false)
              clear()
              position.current = 0
            }
          } catch {
            if (key === generation.current) announce(tr('failed'))
          } finally {
            if (key === generation.current) lock(false)
          }
        }
        async function copy(text, key) {
          const token = ++generation.current
          try {
            await navigator.clipboard.writeText(text)
            if (generation.current === token) announce(tr(key))
          } catch {
            if (generation.current === token) announce(tr('blocked'))
          }
        }
        const disabled = busy || (!input.trim() && !def.allowEmpty)
        const report = readReport(def, content)
        const filtered = selectRows(report, query, category)
        const changed = !!query || category >= 0
        const chart = !!report.bars.length
        const icon = (d, size = 18) =>
          h(
            'svg',
            {
              width: size,
              height: size,
              viewBox: '0 0 24 24',
              'aria-hidden': true,
              fill: 'none',
              stroke: 'currentColor',
              strokeWidth: 1.8,
              strokeLinejoin: 'round',
              strokeLinecap: 'round',
            },
            h('path', { d }),
          )
        const rowView = (r) => {
          const selected = r.index === open
          return h(
            'div',
            { className: 'lx-record', key: r.index },
            btn(
              h(
                React.Fragment,
                null,
                h('span', { className: 'lx-name', dir: 'auto' }, r.name),
                h(
                  'span',
                  { className: 'lx-rail', 'aria-hidden': true },
                  r.width == null ? null : h('span', { style: { width: r.width + '%' } }),
                ),
                h('span', { className: 'lx-num' }, r.value),
                h('span', { className: 'lx-state' }, r.state),
                icon(selected ? 'M6 15l6-6 6 6' : 'M6 9l6 6 6-6', 15),
              ),
              () => expand(selected ? -1 : r.index),
              { 'aria-expanded': selected, className: 'lx-plot' },
            ),
            selected ? h('div', { className: 'lx-point', dir: 'auto' }, r.detail) : null,
          )
        }
        const filters = chart
          ? h(
              'div',
              { className: 'lx-bar lx-filters' },
              h('input', {
                type: 'search',
                'aria-label': tr('filter'),
                placeholder: tr('filter'),
                value: query,
                maxLength: 160,
                autoComplete: 'off',
                disabled: busy,
                onChange: (e) => {
                  generation.current++
                  find(e.target.value)
                  announce('')
                },
              }),
              h(
                'select',
                {
                  'aria-label': tr('status'),
                  value: category,
                  disabled: busy,
                  onChange: (e) => {
                    generation.current++
                    group(Number(e.target.value))
                    announce('')
                  },
                },
                h('option', { value: -1 }, tr('all')),
                ...report.groups.map((v, i) => h('option', { key: i, value: i }, v)),
              ),
              h(
                'span',
                { role: 'status', className: 'lx-count' },
                filtered.length + ' / ' + report.bars.length,
              ),
              changed ? btn(tr('clear'), () => { generation.current++; clear() }) : null,
            )
          : null
        const helpText = h(
          React.Fragment,
          null,
          h('div', null, tr('intro')),
          h('div', { className: 'lx-detail' }, tr('detail')),
          def.skill
            ? h('div', { className: 'lx-detail' }, tr('skill') + ' · ', h('code', null, def.id))
            : null,
          def.guide ? h('div', { className: 'lx-detail' }, tr('guide')) : null,
          h('div', { className: 'lx-detail' }, h('b', null, tr('scope') + ' · '), tr('limits')),
        )
        return h(
          'section',
          {
            'data-lx-panel': def.id,
            lang: zh ? 'zh-CN' : 'en',
            role: 'region',
            'aria-label': tr('title'),
            'aria-busy': busy,
            onKeyDown: (e) => {
              if (dismiss(e)) {
                e.preventDefault()
                e.stopPropagation()
                reset(null)
              }
            },
          },
          h('style', null, css.replaceAll('@self', selector)),
          h(
            'div',
            { className: 'lx-bar' },
            icon(def.path, 25),
            h('strong', null, tr('title')),
            h('span', { className: 'lx-code' }, '/' + def.command),
            h('span', { className: 'lx-spacer' }),
            h(
              'div',
              { role: 'group', 'aria-label': tr('lang'), className: 'lx-switch' },
              btn('English', () => run('en', true), { 'aria-pressed': !zh, lang: 'en' }),
              btn('简体中文', () => run('zh-CN', true), { 'aria-pressed': zh, lang: 'zh-CN' }),
            ),
            btn(icon('M6 6l12 12M6 18 18 6'), () => reset(null), {
              'aria-label': tr('close'),
              title: tr('close'),
              className: 'lx-close',
              disabled: false,
            }),
          ),
          h(
            'div',
            {
              ref: body,
              className: 'lx-data' + (learn ? ' lx-intro' : error ? ' lx-warning' : ''),
              role: error && !learn ? 'alert' : 'region',
              'aria-label': tr('report'),
              'aria-live': chart ? 'off' : 'polite',
              tabIndex: 0,
            },
            learn
              ? helpText
              : h(
                  React.Fragment,
                  null,
                  h('div', { className: 'lx-head' }, report.head),
                  ...report.notes.map((s, i) =>
                    h('div', { className: 'lx-line', dir: 'auto', key: i }, s || '\u00a0'),
                  ),
                  filters,
                  ...filtered.map(rowView),
                  chart && !filtered.length
                    ? h('div', { role: 'status', className: 'lx-detail' }, tr('none'))
                    : null,
                  def.dashboard && !error && !chart
                    ? h('div', { className: 'lx-detail' }, tr('empty'))
                    : null,
                  report.data === null
                    ? null
                    : h(
                        'div',
                        { className: 'lx-export' },
                        h('div', { className: 'lx-caption' }, tr('preview')),
                        h('pre', { dir: 'auto' }, report.data),
                      ),
                ),
          ),
          h(
            'form',
            {
              className: 'lx-bar',
              onSubmit: (e) => {
                e.preventDefault()
                if (!disabled) void run((def.verb + ' ' + input.trim()).trim(), false)
              },
            },
            def.noInput
              ? null
              : h('input', {
                  type: 'text',
                  placeholder: tr('hint'),
                  'aria-label': tr('hint'),
                  maxLength: 4096,
                  autoComplete: 'off',
                  spellCheck: false,
                  disabled: busy,
                  value: input,
                  ref: field,
                  onChange: (e) => fill(e.target.value),
                }),
            btn(tr('run'), undefined, { type: 'submit', disabled, className: 'lx-main' }),
            learn && def.example
              ? btn(tr('example'), () => {
                  fill(def.example)
                  field.current?.focus()
                })
              : null,
            !learn && !error && report.data !== null
              ? btn(tr('data'), () => copy(report.data, 'dataDone'))
              : null,
            !learn && !error && chart && changed
              ? btn(tr('filtered'), () => copy(filtered.map((r) => r.raw).join('\n'), 'rowsDone'), {
                  disabled: busy || !filtered.length,
                })
              : null,
            !learn && !error ? btn(tr('copy'), () => copy(content, 'copied')) : null,
            !view.help
              ? btn(tr(help ? 'back' : 'help'), () => {
                  if (!help) position.current = body.current?.scrollTop || 0
                  toggle(!help)
                  announce('')
                })
              : null,
            notice || busy
              ? h('span', { role: 'status', className: 'lx-status' }, busy ? tr('busy') : notice)
              : null,
          ),
        )
      }
      ctx.slots.inject('conversation.input.dock', () =>
        ctx.slots.register(
          {
            name: 'conversation.input.dock',
            id: def.id,
            locale: def.id,
            order: 22,
            inject: (sessionId) => ({ lxSession: sessionId }),
          },
          Dock,
        ),
      )
    },
  }
}
export const reportStyles = [
  '@self{container-type:inline-size;color-scheme:light dark;font-family:inherit;--lx-accent:light-dark(#146750,#74d6b8)}',
  '@self .lx-warning{border:none;outline:1px solid light-dark(#65428b,#c3adff);outline-offset:-1px}',
  '@self .lx-data{max-height:clamp(150px,31vh,370px);padding:10px 12px;font:inherit;font-size:13px;line-height:1.56;scrollbar-color:color-mix(in srgb,currentColor 40%,transparent) transparent}',
  '@self .lx-line{font:13px/1.5 ui-monospace,Consolas,monospace;padding:5px 0}',
  '@self .lx-head{font-family:inherit;font-weight:650;line-height:1.6}',
  '@self .lx-detail{opacity:1;font-size:13px;line-height:1.65}',
  '@self .lx-caption{border-top:1px solid color-mix(in srgb,currentColor 18%,transparent);margin-top:7px;padding-top:8px;font-weight:600}',
  '@self .lx-export pre{font:13px/1.6 ui-monospace,Consolas,monospace;white-space:pre-wrap;tab-size:5;margin:6px 0 0;overflow-wrap:anywhere;word-break:normal;color:inherit;background:none}',
  '@self .lx-close{display:inline-flex;align-items:center;justify-content:center;min-width:34px;padding:4px}',
  '@self .lx-code{opacity:1;overflow-wrap:anywhere}',
  '@self .lx-main:enabled{background:#146750;color:white}',
  '@self input,@self select{caret-color:var(--lx-accent);border:1px solid color-mix(in srgb,currentColor 47%,transparent)}',
  '@self input::placeholder{opacity:.9}',
  '@self input::selection,@self .lx-data ::selection{background:color-mix(in srgb,var(--lx-accent) 24%,transparent)}',
  '@self .lx-filters{padding:7px 0;margin-bottom:4px;font-size:13px}',
  '@self .lx-filters select{max-width:100%;min-height:34px;font:inherit;color:inherit;border-radius:7px;background-color:transparent;padding:4px 7px}',
  '@self .lx-filters option{color:CanvasText;background:Canvas}',
  '@self .lx-count{font-variant-numeric:tabular-nums;white-space:nowrap;padding:0 4px}',
  '@self .lx-record+.lx-record{border-top:1px solid color-mix(in srgb,currentColor 12%,transparent)}',
  '@self button.lx-plot{display:grid;grid-template-columns:minmax(5em,1.2fr) minmax(70px,2fr) minmax(5em,auto) minmax(5em,.8fr) 16px;align-items:center;gap:12px;width:100%;padding:8px 5px;white-space:normal;text-align:left;overflow-wrap:anywhere;border:0;border-radius:5px;font-weight:500}',
  '@self .lx-plot[aria-expanded=true],@self .lx-point{background:color-mix(in srgb,currentColor 6%,transparent)}',
  '@self .lx-name{font-family:ui-monospace,Consolas,monospace}',
  '@self .lx-num{font-weight:650;font-variant-numeric:tabular-nums;text-align:end}',
  '@self .lx-rail{height:9px;border-radius:2px;overflow:hidden;background:color-mix(in srgb,currentColor 13%,transparent)}',
  '@self .lx-rail:empty{height:1px;background:none;border-top:1px dashed currentColor}',
  '@self .lx-rail span{display:block;height:100%;border-radius:2px;background:light-dark(#0072b2,#56b4e9)}',
  '@self .lx-point{padding:6px 10px 9px;font-variant-numeric:tabular-nums}',
  '@self button:active:enabled{box-shadow:inset 0 0 0 2px currentColor}',
  '@self :focus-visible{outline-offset:1px}',
  '@container (width<540px){@self button.lx-plot{grid-template-columns:1fr auto 16px;gap:5px 12px}@self .lx-rail{grid-column:1;grid-row:2}@self .lx-state{grid-column:2;grid-row:2;text-align:end}}',
  '@media (forced-colors:active){@self .lx-rail{outline:1px solid CanvasText}@self .lx-rail span{forced-color-adjust:none;background:Highlight}}',
].join('\n')

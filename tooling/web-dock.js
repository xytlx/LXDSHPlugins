// The same audited view is emitted into each independently installable bundle.
// A panel exists only while its result is open in the issuing browser session.
export function present(def, result) {
  const raw = typeof result?.text === 'string' ? result.text : ''
  const head = raw.split('\n', 1)[0]
  const zh = /[\u3400-\u9fff]/u.test(head.split(' | ')[0])
  const frame = { zh, error: result?.kind !== 'success', content: raw }
  if (!frame.error && def.intro && head === def.identity + ' · ' + def.heading[zh ? 1 : 0])
    frame.help = true
  if (!def.reader || frame.error) return frame
  const line = /^(?:字节|Bytes) \[(\d+), (\d+)\) \/ (\d+) · (.+)$/u.exec(head)
  if (!line || !raw.startsWith(head + '\n\n')) return frame
  const [, a, b, c, task] = line
  return {
    ...frame,
    content: raw.slice(head.length + 2),
    page: {
      start: Number(a),
      end: Number(b),
      total: Number(c),
      next: task.endsWith('/lxread next'),
    },
  }
}

export function subscribeResults(def) {
  const views = new Map()
  return {
    listen(id, update) {
      let local = views.get(id)
      if (!local) views.set(id, (local = new Set()))
      local.add(update)
      return () => {
        local.delete(update)
        if (!local.size) views.delete(id)
      }
    },
    emit(id, name, result) {
      const local = views.get(id)
      if (!local) return
      // No result inspection for unrelated commands.
      const notice = name === def.command ? present(def, result) : null
      for (const update of local) update(notice)
    },
  }
}

function client(require, def) {
  const React = require('react')
  const h = React.createElement
  const words = {
    title: def.title,
    hint: def.hint,
    intro: def.intro || def.title,
    detail: def.detail || def.title,
    run: def.action,
    close: ['Close', '关闭'],
    next: ['Next segment', '下一段'],
    end: ['End of file', '已读完'],
    stop: ['Stop', '停止'],
    busy: ['Working…', '处理中…'],
    help: ['Help', '帮助'],
    bytes: ['Bytes', '字节'],
    empty: ['Empty file', '空文件'],
    error: ['Check input', '请检查输入'],
    failure: [
      'Cannot run this command. Check your connection and retry.',
      '命令执行失败，请检查连接并重试。',
    ],
    lang: ['Language', '语言'],
    report: ['Result', '结果'],
    unsaved: ['Preference not saved', '偏好未保存'],
  }
  const lexicon = {}
  for (const [key, value] of Object.entries(words)) {
    lexicon[key + '.en'] = value[0]
    lexicon[key + '.zh'] = value[1]
  }
  return {
    inject: ['slots', 'remote', 'remote.commands', 'locale'],
    apply(ctx) {
      const feed = subscribeResults(def)
      ctx.on('command/executed', feed.emit)
      ctx.effect(() => ctx.locale.register(def.id, { en: lexicon, zh: lexicon }))
      function Dock({ lxSession, t }) {
        const [view, setView] = React.useState(null)
        const [input, setInput] = React.useState('')
        const [busy, setBusy] = React.useState(false)
        const [notice, setNotice] = React.useState('')
        const epoch = React.useRef(0)
        const body = React.useRef(null)
        React.useEffect(() => {
          setView(null)
          setInput('')
          setBusy(false)
          const off = feed.listen(lxSession, (v) => {
            epoch.current++
            setBusy(false)
            setNotice('')
            setInput('')
            setView(v ? { ...v, session: lxSession } : null)
          })
          return () => {
            epoch.current++
            off()
          }
        }, [lxSession])
        React.useEffect(() => {
          if (body.current) body.current.scrollTop = 0
        }, [view?.page?.start, view?.content])
        if (!view || view.session !== lxSession) return null
        const { zh, page, error } = view
        const tr = (key) => t(key + (zh ? '.zh' : '.en'))
        const styleId = '[data-lx-panel="' + def.id + '"]'
        function close() {
          epoch.current++
          setBusy(false)
          setNotice('')
          setInput('')
          setView(null)
        }
        async function issue(arg) {
          const reply = await ctx.remote.commands.execute(lxSession, '/' + def.command + ' ' + arg, [])
          if (!reply.ok || !reply.value?.result) throw Error('unavailable')
          return present(def, reply.value.result)
        }
        async function act(arg) {
          if (busy) return
          const request = ++epoch.current
          setBusy(true)
          setNotice('')
          try {
            let result = await issue(arg)
            if (epoch.current !== request) return
            if (!result.error && (arg === 'en' || arg === 'zh-CN')) {
              const nextLanguage = arg === 'zh-CN'
              if (/未保存|could not be saved/iu.test(result.content))
                setNotice(t('unsaved.' + (nextLanguage ? 'zh' : 'en')))
              if (view.page) result = { ...view, zh: nextLanguage }
              else if (!view.error && view.content.startsWith('LX') && view.content.includes('\n')) {
                const key = def.reader ? 'help' : 'show'
                result = await issue(key)
              }
            }
            if (epoch.current === request) setView({ ...result, session: lxSession })
          } catch {
            if (epoch.current === request) setNotice(tr('failure'))
          } finally {
            if (epoch.current === request) setBusy(false)
          }
        }
        const button = (label, action, opts = {}) =>
          h(
            'button',
            {
              type: 'button',
              disabled: busy,
              onClick: action,
              ...opts,
            },
            label,
          )
        const range = page ? tr('bytes') + ' [' + page.start + ', ' + page.end + ') / ' + page.total : ''
        const progress = page ? (page.total ? (100 * page.end) / page.total : 100) : 0
        const label = page
          ? page.next
            ? range
            : range + ' · ' + tr('end')
          : error
            ? tr('error')
            : tr('report')
        const header = h(
          'div',
          { className: 'lx-bar' },
          h(
            'svg',
            {
              width: 24,
              height: 24,
              viewBox: '0 0 24 24',
              'aria-hidden': true,
              fill: 'none',
              stroke: 'currentColor',
              strokeWidth: 1.7,
              strokeLinejoin: 'round',
              strokeLinecap: 'round',
            },
            h('path', { d: def.path }),
          ),
          h('strong', null, tr('title')),
          h('span', { className: 'lx-spacer' }),
          h(
            'div',
            { role: 'group', 'aria-label': tr('lang'), className: 'lx-switch' },
            button('English', () => act('en'), { 'aria-pressed': !zh, lang: 'en' }),
            button('简体中文', () => act('zh-CN'), { 'aria-pressed': zh, lang: 'zh-CN' }),
          ),
          button('×', close, {
            'aria-label': tr('close'),
            title: tr('close'),
            className: 'lx-close',
            disabled: false,
          }),
        )
        const pathForm = () =>
          h(
            'form',
            {
              className: 'lx-bar',
              onSubmit: (e) => {
                e.preventDefault()
                if (input.trim() || def.allowEmpty) void act((def.verb + ' ' + input.trim()).trim())
              },
            },
            def.noInput
              ? null
              : h('input', {
                  type: 'text',
                  value: input,
                  placeholder: tr('hint'),
                  'aria-label': tr('hint'),
                  maxLength: 4096,
                  onChange: (e) => setInput(e.target.value),
                  autoComplete: 'off',
                  spellCheck: false,
                  disabled: busy,
                }),
            button(tr('run'), undefined, {
              type: 'submit',
              className: 'lx-main',
              disabled: busy || (!input.trim() && !def.allowEmpty),
            }),
            ...(def.extra || []).map(([key, en, cn]) => button(zh ? cn : en, () => act(key), { key })),
          )
        const footer = page
          ? h(
              'div',
              { className: 'lx-bar' },
              h('span', { role: 'status', className: 'lx-position' }, label),
              h('span', { className: 'lx-spacer' }),
              button(page.next ? tr('stop') : tr('help'), () => act(page.next ? 'stop' : 'help')),
              page.next ? button(tr('next'), () => act('next'), { className: 'lx-main' }) : null,
            )
          : pathForm()
        return h(
          'section',
          {
            'data-lx-panel': def.id,
            lang: zh ? 'zh-CN' : 'en',
            role: 'region',
            'aria-label': tr('title'),
            'aria-busy': busy,
            onKeyDown: (e) => {
              if (e.key === 'Escape') {
                e.preventDefault()
                e.stopPropagation()
                close()
              }
            },
          },
          h('style', null, css.replaceAll('@self', styleId)),
          header,
          page
            ? h(
                'div',
                { className: 'lx-track', 'aria-hidden': true },
                h('div', { style: { width: progress + '%' } }),
              )
            : null,
          h(
            'div',
            {
              key: page?.start,
              ref: body,
              className: 'lx-data' + (error ? ' lx-warning' : '') + (view.help ? ' lx-intro' : ''),
              'aria-live': page ? 'off' : 'polite',
              tabIndex: 0,
              dir: 'auto',
              role: error ? 'alert' : 'region',
              'aria-label': tr('report'),
            },
            view.help
              ? h(
                  React.Fragment,
                  null,
                  h('div', null, tr('intro')),
                  h('div', { className: 'lx-detail' }, tr('detail')),
                )
              : view.content || (page ? tr('empty') : tr('report')),
          ),
          notice || busy ? h('div', { role: 'status' }, notice || tr('busy')) : null,
          footer,
        )
      }
      ctx.slots.inject('conversation.input.dock', () =>
        ctx.slots.register(
          {
            name: 'conversation.input.dock',
            id: def.id,
            order: 22,
            locale: def.id,
            inject: (sessionId) => ({ lxSession: sessionId }),
          },
          Dock,
        ),
      )
    },
  }
}

const css = [
  '@self{box-sizing:border-box;width:100%;min-width:0;text-align:left;margin:0 0 10px;padding:12px 14px;display:flex;flex-direction:column;gap:10px;border:1px solid color-mix(in srgb,currentColor 19%,transparent);border-radius:16px;background:color-mix(in srgb,currentColor 2.5%,transparent);font-size:14px;color:inherit;line-height:1.5;font-variant-numeric:tabular-nums}',
  '@self *{box-sizing:border-box}',
  '@self .lx-bar,@self .lx-switch{display:flex;align-items:center;gap:7px;flex-wrap:wrap;margin:0}',
  '@self .lx-switch{gap:0;background:color-mix(in srgb,currentColor 6%,transparent);padding:2px;border-radius:9px}',
  '@self .lx-spacer{flex:1}',
  '@self strong{font-weight:650;font-size:15px}',
  '@self .lx-data{user-select:text;cursor:text;white-space:pre-wrap;overflow-wrap:anywhere;overflow:auto;max-height:clamp(90px,24vh,280px);padding:10px 12px;border-radius:8px;background:color-mix(in srgb,currentColor 4.6%,transparent);font:13px/1.62 ui-monospace,Consolas,monospace;overscroll-behavior:contain}',
  '@self .lx-data.lx-intro{font:inherit;background:none;padding:1px 0 3px}',
  '@self .lx-detail{font-size:13px;margin-top:4px;opacity:.86}',
  '@self .lx-warning{border-inline-start:3px solid #cf741d}',
  '@self .lx-track{height:4px;border-radius:4px;background:color-mix(in srgb,currentColor 9%,transparent);overflow:hidden}',
  '@self .lx-track>div{height:100%;background:#199777}',
  '@self input,@self button{min-height:34px;color:inherit;font:inherit;line-height:1.4;padding:6px 11px;background:transparent;border:1px solid color-mix(in srgb,currentColor 22%,transparent);border-radius:8px}',
  '@self input{min-width:90px;flex:1 1 180px}',
  '@self input::placeholder{opacity:.8;color:inherit}',
  '@self button{cursor:pointer;white-space:nowrap;font-size:13px;font-weight:550}',
  '@self button[aria-pressed]{border:none;min-height:28px;padding:4px 9px;border-radius:7px;font-size:12px}',
  '@self button[aria-pressed=true]{background:color-mix(in srgb,currentColor 13%,transparent);font-weight:700}',
  '@self .lx-main{background:#146750;border-color:#146750;color:white}',
  '@self .lx-close{border:none;font:22px/1 system-ui;padding:3px 8px}',
  '@self button:hover:enabled{box-shadow:inset 0 0 0 1px currentColor}',
  '@self button:disabled{opacity:.68;cursor:default}',
  '@self button.lx-main:disabled{opacity:1;background:#526c65;border-color:#526c65}',
  '@self :focus-visible{outline:2px solid currentColor;outline-offset:2px}',
  '@self button.lx-main:focus-visible{outline-color:#209a80}',
].join('\n')

export function artifact(def) {
  const functions = [present, subscribeResults, client]
    .map((fn) => fn.toString().replaceAll('\r\n', '\n'))
    .join('\n\n')
  return (
    '// Generated by node tooling/build.js. Edit tooling/web-dock.js instead.\nwindow.__ModuleLoader__.load({\n  id: ' +
    JSON.stringify(def.id) +
    ',\n  factory(require) {\n' +
    '    const css = ' +
    JSON.stringify(css) +
    '\n' +
    functions
      .split('\n')
      .map((s) => (s ? '    ' + s : ''))
      .join('\n') +
    '\n    return client(require, ' +
    JSON.stringify(def) +
    ')\n  }\n})\n'
  )
}

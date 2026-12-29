function workshop(require, def, css) {
  const React = require('react'),
    h = React.createElement,
    n = def.n
  const sample = typeof def.sample === 'string' ? def.sample : JSON.stringify(def.sample, null, 2)
  const raw = [110, 106].includes(n)
  const listeners = new Set()

  const columns = {
    101: [
      ['expected', 'Reference', '预期目录'],
      ['actual', 'Observed', '实际目录'],
    ],
    103: [
      ['base', 'Old', '旧预设'],
      ['mine', 'Local', '个人预设'],
      ['next', 'New', '新预设'],
    ],
    104: [
      ['original', 'Source', '源清单'],
      ['backup', 'Backup', '备份清单'],
    ],
    107: [
      ['text', 'Original', '原文'],
      ['current', 'Revision', '修订稿'],
    ],
  }
  function getData(s) {
    return raw ? s : JSON.parse(s)
  }
  return {
    inject: ['slots', 'remote', 'remote.commands', 'locale'],
    apply(ctx) {
      ctx.on('command/executed', (id, cmd, result) => {
        for (const fn of listeners) fn(id, cmd, result)
      })
      ctx.effect(() =>
        ctx.locale.register(def.id, { en: { title: def.title[0] }, zh: { title: def.title[1] } }),
      )
      function Dock({ lxSession }) {
        const [opened, show] = React.useState(null)
        React.useEffect(() => {
          show(null)
          const listen = (id, cmd, result) => {
            if (lxSession !== id) return
            if (cmd !== def.command) {
              show(null)
              return
            }
            const text = String(result?.text || '').split('\n')[0]
            show({
              zh: /[\u3400-\u9fff]/u.test(text),
              demo: def.title.some((s) => text === def.identity + ' · ' + s),
            })
          }
          listeners.add(listen)
          return () => listeners.delete(listen)
        }, [lxSession])
        return (
          opened &&
          h(Panel, { key: lxSession, session: lxSession, opened, close: () => show(null) })
        )
      }
      function Panel({ session, opened, close }) {
        const [lang, language] = React.useState(Number(opened.zh)),
          [text, write] = React.useState('')
        const [result, setResult] = React.useState(null),
          [query, find] = React.useState(''),
          [busy, lock] = React.useState(false)
        const [note, say] = React.useState(''),
          [help, toggle] = React.useState(false),
          [rawLog, log] = React.useState(null)
        const [assets, attach] = React.useState(null),
          [example, mark] = React.useState(false)
        const scroll = React.useRef(null),
          live = React.useRef(true)
        const tr = (a, b) => (lang ? b : a)
        const unknown = tr(
          'Check the file format and compare with the example.',
          '请对照示例检查文件格式。',
        )
        function modified() {
          setResult(null)
          say('')
          find('')
          mark(false)
        }
        const picture = n === 108 ? pictureTools(React, h, tr, modified) : null
        function reset() {
          modified()
          write('')
          log(null)
          attach(null)
          picture?.reset()
          toggle(false)
        }
        function change(s) {
          modified()
          log(null)
          write(typeof s === 'string' ? s : JSON.stringify(s, null, 2))
        }
        let model
        try {
          model = getData(text)
        } catch {}
        const title = (code) => def.states[code]?.[lang] || code
        function action(fn) {
          return async () => {
            if (busy) return
            lock(true)
            say('')
            try {
              await fn()
            } catch (e) {
              say(
                e instanceof SyntaxError || e instanceof TypeError || !e?.message
                  ? unknown
                  : e.message,
              )
            } finally {
              lock(false)
            }
          }
        }
        async function preference(value) {
          language(value)
          say('')
          try {
            const res = await ctx.remote.commands.execute(
              session,
              '/' + def.command + (value ? ' zh-CN' : ' en'),
              [],
            )
            if (
              !res.ok ||
              res.value?.result?.kind !== 'success' ||
              /未保存|could not be saved/.test(res.value.result.text)
            )
              throw Error()
          } catch {
            say(value ? '偏好未保存' : 'Preference not saved')
          }
        }
        async function go(d, demo = false) {
          setResult(null)
          find('')
          toggle(false)
          const imgs = !demo && picture?.ready ? await picture.exportAll() : null
          if (imgs) d = { limit: d.limit, sizes: imgs.map((b) => 4 * Math.ceil(b.size / 3)) }
          if (n === 109 && assets && !demo) d = { ...d, assets: assets.index }
          // Format both views at input time. A language switch never repeats file access.
          const primary = await execute(solve, d, { zh: false })
          let localized = primary
          if (n === 110) {
            const translate = (s) =>
              s
                .replace('Unreadable record', '记录损坏')
                .replace('Repeated sequence ', '重复序号 ')
                .replace('Sequence jump ', '序号跳变 ')
            const rows = primary.rows.map(([key, a, b]) => [
              key,
              a,
              key === 'recovered' ? b : translate(b),
            ])
            const md = primary.files['recovered.md'].replace(/^> L\d+ · .*$/gm, translate)
            localized = { ...primary, rows, files: { 'recovered.md': md } }
          } else if ([103, 105, 108, 109, 111, 116, 119, 120].includes(n)) {
            localized = await execute(solve, d, { zh: true })
          }
          for (const r of new Set([primary, localized])) {
            if (n === 109 && !assets) delete r.files['index.html']
            if (imgs)
              r.batches.forEach((batch, index) =>
                batch.forEach(
                  (i) =>
                    (r.files[
                      'batch-' + (index + 1) + '/' + (i ? 'crop-' + i : 'overview') + '.png'
                    ] = imgs[i]),
                ),
              )
            if (n === 109 && assets && !demo)
              for (const name of r.matches) r.files['assets/' + name] = assets.map.get(name)
            r.files['report.json'] = JSON.stringify({ counts: r.counts, rows: r.rows }, null, 2)
          }
          setResult([primary, localized])
          mark(demo)
          requestAnimationFrame(() => {
            if (live.current && scroll.current) scroll.current.scrollTop = 0
          })
        }
        async function demo() {
          reset()
          write(sample)
          await go(def.sample, true)
        }
        React.useEffect(() => {
          live.current = true
          return () => {
            live.current = false
          }
        }, [])
        React.useEffect(() => {
          language(Number(opened.zh))
          if (opened.demo) action(demo)()
        }, [opened])
        function btn(id, en, zh, fn, attr = {}) {
          return h(
            'button',
            { type: 'button', 'data-act': id, onClick: action(fn), disabled: busy, ...attr },
            tr(en, zh),
          )
        }
        function bar(...children) {
          return h('div', { className: 'bar' }, ...children)
        }
        function pick(id, en, zh, fn, options = {}) {
          return h(
            'label',
            { key: id, className: 'pick' },
            tr(en, zh),
            h('input', {
              'data-pick': id,
              type: 'file',
              disabled: busy,
              ...options,
              onChange: (e) => {
                const files = [...e.target.files]
                e.target.value = ''
                if (files.length)
                  action(async () => {
                    if (
                      files.length > 10000 ||
                      files.reduce((a, b) => a + b.size, 0) >
                        (options.webkitdirectory ? 256 : n === 110 ? 128 : 48) * 1048576
                    )
                      throw Error(tr('Use a smaller selection.', '请减小选取范围。'))
                    await fn(files)
                  })()
              },
            }),
          )
        }
        const parse = async (f) => JSON.parse(await f.text())
        const take = pick(
          'file',
          n === 108 ? 'Image' : raw ? 'Open file' : 'Load JSON',
          n === 108 ? '选择图片' : raw ? '打开文件' : '导入 JSON',
          async ([f]) => {
            if (n === 108) {
              await picture.open(f)
              change({ limit: model?.limit || 1200000 })
              return
            }
            if (n === 110) {
              if (/\.zs(td|t)$/i.test(f.name))
                throw Error(
                  tr('Use the offline reader for Zstandard.', '请用离线读取器处理压缩文件。'),
                )
              reset()
              log(f)
              return
            }
            const s = raw ? await f.text() : await parse(f)
            reset()
            change(s)
          },
          n === 108 ? { accept: 'image/png,image/jpeg' } : {},
        )
        function folder(id, en, zh) {
          return pick(
            id,
            en,
            zh,
            async (files) => {
              const map = new Map(),
                index = [],
                list = Object.create(null)
              for (const f of files) {
                const name = f.webkitRelativePath.split('/').slice(1).join('/')
                if (f.size > 67108864 || !name || map.has(name)) throw Error()
                const sha256 = Array.from(
                  new Uint8Array(await crypto.subtle.digest('SHA-256', await f.arrayBuffer())),
                  (b) => b.toString(16).padStart(2, '0'),
                ).join('')
                map.set(name, f)
                index.push({ name, sha256 })
                list[name] = sha256
              }
              if (n === 109) {
                attach({ map, index })
                change({ refs: model?.refs || [], assets: index })
              } else if (id === 'source')
                change({
                  target: model?.target ?? {},
                  sources: [
                    ...(model?.sources ?? []),
                    { root: files[0].webkitRelativePath.split('/')[0], files: list },
                  ],
                })
              else change({ sources: model?.sources ?? [], target: list })
            },
            { webkitdirectory: '', multiple: true },
          )
        }
        const number = (key, en, zh) =>
          h(
            'label',
            { key },
            tr(en, zh),
            h('input', {
              type: 'number',
              'data-field': key,
              min: 0,
              disabled: busy,
              value: model?.[key] ?? '',
              onChange: (e) =>
                change({ ...model, [key]: e.target.value === '' ? null : Number(e.target.value) }),
            }),
          )
        const inputs = bar(
          take,
          ...(columns[n] || []).map(([k, en, zh]) =>
            pick(k, en, zh, async ([f]) => {
              const v = n === 107 ? await f.text() : await parse(f)
              const next = { ...model, [k]: v }
              if (n === 107 && k === 'text') Object.assign(next, { path: f.name, from: 1, to: 1 })
              if (n === 104) next.independent = false
              change(next)
            }),
          ),
          n === 109 && folder('backup', 'Backup folder', '备份目录'),
          n === 115 && folder('source', 'Add source', '新增来源'),
          n === 115 && folder('target', 'Target', '目标目录'),
          n === 102 &&
            pick(
              'packages',
              'Package manifests',
              '包清单',
              async (files) =>
                change({
                  hosts: model?.hosts || def.sample.hosts,
                  packages: await Promise.all(files.map(parse)),
                }),
              { multiple: true },
            ),
          n === 111 &&
            pick(
              'skills',
              'SKILL.md',
              '技能声明',
              async (files) => {
                const skills = []
                for (const f of files) {
                  const s = (await f.text()).replace(/\r/g, '')
                  const meta = /^---\n([\s\S]+?)\n---/.exec(s)?.[1]
                  if (!meta) throw Error()
                  const field = (k) =>
                    meta
                      .split('\n')
                      .find((l) => l.startsWith(k + ':'))
                      ?.slice(k.length + 1)
                      .trim()
                      .replace(/^["'](.*)["']$/, '$1')
                  const description = field('description')
                  if (!description || /^[|>]/.test(description))
                    throw Error(
                      tr('Use a JSON snapshot for multiline YAML.', '多行 YAML 请改用 JSON 快照。'),
                    )
                  const id = field('name') || f.name
                  skills.push({
                    id,
                    provider:
                      model?.skills?.find?.((v) => v.id === id)?.provider ??
                      field('provider') ??
                      null,
                    description,
                  })
                }
                change({ skills, limit: model?.limit })
              },
              { multiple: true },
            ),
          n === 113 &&
            pick('notes', 'Text excerpts', '摘录', async ([f]) =>
              change({
                budget: 8192,
                items: (await f.text())
                  .split(/\r?\n/)
                  .map((text, i) => ({
                    source: f.name + ' L' + (i + 1),
                    text,
                    kind: 'note',
                    selected: false,
                  }))
                  .filter((x) => x.text.trim()),
              }),
            ),
          btn('demo', 'Try example', '试用示例', demo),
          btn('clear', 'Clear', '清空', reset),
        )
        const extra =
          n === 119
            ? bar(
                number('free', 'Free', '可用'),
                number('reserve', 'Reserve', '保留'),
                number('per', 'Session', '每会话'),
                number('planned', 'Count', '计划'),
              )
            : n === 107
              ? bar(
                  number('from', 'First', '起始行'),
                  number('to', 'Last', '末行'),
                  typeof model?.text === 'string' &&
                    h(
                      'details',
                      null,
                      h('summary', null, tr('Select lines', '选择原文行')),
                      h(
                        'pre',
                        { className: 'rows' },
                        model.text
                          .split('\n')
                          .slice(0, 3000)
                          .map((line, i) =>
                            h(
                              'button',
                              {
                                key: i,
                                style: { display: 'block' },
                                onClick: (e) =>
                                  change({
                                    ...model,
                                    from: e.shiftKey ? Math.min(model.from, i + 1) : i + 1,
                                    to: i + 1,
                                  }),
                                'aria-pressed': i + 1 >= model.from && i + 1 <= model.to,
                              },
                              i + 1 + ' ' + line,
                            ),
                          ),
                      ),
                    ),
                )
              : n === 104
                ? h(
                    'label',
                    null,
                    h('input', {
                      type: 'checkbox',
                      checked: model?.independent === true,
                      onChange: (e) => change({ ...model, independent: e.target.checked }),
                    }),
                    tr(
                      ' I verified independent locations. Manifest only. For a physical drill use restore.js.',
                      ' 已核实独立位置。此处仅比对清单，实盘演练请用 restore.js。',
                    ),
                  )
                : n === 108
                  ? number('limit', 'Budget (B)', '上限（字节）')
                  : n === 113 && Array.isArray(model?.items)
                    ? h(
                        'div',
                        null,
                        number('budget', 'Budget (B)', '上限（字节）'),
                        h(
                          'div',
                          { className: 'rows' },
                          model.items.slice(0, 500).map((item, i) =>
                            h(
                              'label',
                              { key: i, style: { display: 'block' } },
                              h('input', {
                                type: 'checkbox',
                                checked: item?.selected !== false,
                                onChange: (e) =>
                                  change({
                                    ...model,
                                    items: model.items.with(i, {
                                      ...item,
                                      selected: e.target.checked,
                                    }),
                                  }),
                              }),
                              String(item?.text).slice(0, 140),
                            ),
                          ),
                        ),
                      )
                    : null
        const editor = h(
          'div',
          null,
          inputs,
          extra,
          picture?.panel,
          rawLog
            ? h('div', null, rawLog.name + ' · ' + rawLog.size + ' B')
            : h('textarea', {
                'aria-label': tr('Local input', '本地输入'),
                value: text,
                placeholder: sample.slice(0, 480),
                spellCheck: false,
                disabled: busy,
                onChange: (e) => change(e.target.value),
              }),
          bar(
            btn('run', 'Run', '运行', () => go(rawLog ? lines(rawLog) : getData(text)), {
              className: 'main',
            }),
            h('small', null, tr('Local processing · no upload', '本地处理 · 不上传文件')),
          ),
        )
        function results(r) {
          const keys = Object.keys(r.files),
            limit = Math.max(1, ...(r.bars || []).slice(0, 100).map((x) => x[1]))
          const entries = r.rows.filter(([k, a, b]) =>
            [title(k), a, b].join(' ').toLowerCase().includes(query.trim().toLowerCase()),
          )
          const report = entries.map(([k, ...rest]) => [title(k), ...rest].join(' · ')).join('\n')
          const data = keys.find((k) => /\.md$/.test(k))
          async function copy(v) {
            try {
              await navigator.clipboard.writeText(v)
              say(tr('Copied', '已复制'))
            } catch {
              say(tr('Copy blocked. Use Export.', '无法复制，请使用导出。'))
            }
          }
          async function download() {
            const blob = await zip(r.files)
            const url = URL.createObjectURL(blob),
              a = document.createElement('a')
            a.href = url
            a.download = def.id + '.zip'
            a.click()
            setTimeout(() => URL.revokeObjectURL(url), 30000)
          }
          return h(
            'div',
            null,
            n === 107 &&
              r.rows.some((x) => x[0] === 'ambiguous') &&
              bar(
                ...JSON.parse(r.files['anchor.json'])
                  .hits.slice(0, 20)
                  .map((choice) =>
                    btn(
                      'choose-' + choice,
                      'Line ' + choice,
                      '第 ' + choice + ' 行',
                      () => go({ ...model, choice }),
                      { key: choice },
                    ),
                  ),
              ),
            bar(
              example && h('b', null, tr('Example', '示例')),
              ...Object.entries(r.counts).map(([k, v]) =>
                h('span', { className: 'chip', key: k }, title(k) + '  ' + v),
              ),
            ),
            r.bars
              ?.slice(0, 12)
              .map(([label, num, unit], i) =>
                h(
                  'div',
                  { className: 'item', key: i },
                  label,
                  h(
                    'div',
                    { className: 'track' },
                    h('span', { style: { width: (num / limit) * 100 + '%' } }),
                  ),
                  num + ' ' + unit,
                ),
              ),
            bar(
              h('input', {
                type: 'search',
                placeholder: tr('Filter rows', '筛选结果'),
                value: query,
                onChange: (e) => find(e.target.value),
              }),
              entries.length + ' / ' + r.rows.length,
              btn('edit', 'Edit input', '编辑输入', () => {
                setResult(null)
                find('')
              }),
              btn('copy', 'Copy rows', '复制条目', () => copy(report)),
              data && btn('data', 'Copy ' + data, '复制 ' + data, () => copy(r.files[data])),
              btn('save', 'Export ZIP', '导出 ZIP', download, { className: 'main' }),
            ),
            h(
              'div',
              { className: 'rows', 'data-results': def.id },
              entries.length
                ? entries
                    .slice(0, 150)
                    .map(([k, a, b], i) =>
                      h(
                        'div',
                        { className: 'item', key: i },
                        h('b', null, title(k)),
                        h('span', null, a),
                        h('span', null, b),
                      ),
                    )
                : tr('No matching records.', '没有匹配记录。'),
            ),
            h(
              'small',
              null,
              (entries.length > 150 ? tr('First 150 shown. ', '显示前 150 条。') : '') +
                tr('Full export · ', '完整导出 · ') +
                keys.slice(0, 5).join(' · ') +
                (keys.length > 5 ? ' …' : ''),
            ),
          )
        }
        return h(
          'section',
          {
            'data-lx-panel': def.id,
            ref: scroll,
            onKeyDown: (e) => {
              if (e.key === 'Escape' && !e.nativeEvent.isComposing) {
                e.stopPropagation()
                close()
              }
            },
            lang: lang ? 'zh-CN' : 'en',
            'aria-label': def.title[lang],
          },
          h('style', null, css),
          h(
            'header',
            { className: 'bar' },
            h('strong', null, def.title[lang]),
            btn('en', 'English', 'English', () => preference(0), { 'aria-pressed': !lang }),
            btn('zh', '简体中文', '简体中文', () => preference(1), { 'aria-pressed': !!lang }),
            btn('help', help ? 'Back' : 'Help', help ? '返回' : '帮助', () => toggle(!help)),
            btn('close', '×', '×', close, { 'aria-label': tr('Close', '关闭') }),
          ),
          h(
            'div',
            { className: 'inside' },
            h('small', null, def.identity + '  /' + def.command),
            h('div', null, def.intro[lang]),
            (help || !result) && h('div', null, def.detail[lang]),
            help &&
              h(
                'p',
                null,
                tr(
                  'Use the example to see the format. Clear it before loading private files. Export creates a new ZIP with the full results. Review before sharing.',
                  '试用示例查看输入格式，清空后再导入个人文件。导出会生成包含全部结果的 ZIP，分享前请复核。',
                ),
              ),
            h('div', { role: 'alert' }, busy ? tr('Working…', '处理中…') : note),
            !help && (result ? results(result[lang]) : editor),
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

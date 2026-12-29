// Generated from tooling/workshop
window.__ModuleLoader__.load({id:"lx-focus-crop-sheet",factory(require){
// Shared browser engine. No disk access, network access or evaluation of input.
async function execute(solve, data, options = {}) {
  const rows = [],
    files = Object.create(null),
    counts = Object.create(null)
  const tr = (en, zh) => (options.zh ? zh : en)
  function need(
    value,
    en = 'Check the input against the example.',
    zh = '输入有误，请对照示例检查字段。',
  ) {
    if (!value) throw new Error(tr(en, zh))
  }
  function text(s) {
    need(typeof s === 'string' && s.trim() && s.length <= 2000000)
    return s
  }
  function list(a) {
    need(Array.isArray(a) && a.length <= 100000)
    return a
  }
  function path(s) {
    const p = text(s).replaceAll('\\', '/')
    need(
      p.length < 2048 &&
        !/[:\u0000-\u001f<>|"?*]/.test(p) &&
        p
          .split('/')
          .every((v) => v && !/[ .]$/.test(v) && !/^(con|aux|nul|prn|com\d|lpt\d)(\.|$)/i.test(v)),
      'Unsafe relative path.',
      '请使用安全的相对路径。',
    )
    return p
  }
  function row(code, label, info = '') {
    counts[code] = (counts[code] ?? 0) + 1
    rows.push([code, String(label), String(info)])
  }
  function file(name, x) {
    files[path(name)] = typeof x === 'string' ? x : JSON.stringify(x, null, 2)
  }
  const ok = (x) => x && typeof x === 'object' && !Array.isArray(x)
  const size = (x) => new TextEncoder().encode(x).length
  const extra = await solve(data, { row, need, list, text, tr, file, size, ok, path, options })
  return { rows, counts, files, ...extra }
}

async function solve(d, h) {
  const { row, need, list, text, tr, file, size, ok, path } = h
  const batches = []
  let sum = 0
  need(Number.isSafeInteger(d.limit) && d.limit > 0)
  for (const [i, n] of list(d.sizes).entries()) {
    need(Number.isSafeInteger(n) && n > 0)
    if (n > d.limit) {
      row('blocked', '#' + (i + 1), n + ' B')
      continue
    }
    if (!batches.length || sum + n > d.limit || batches.at(-1).length >= 10) {
      batches.push([])
      sum = 0
    }
    batches.at(-1).push(i)
    sum += n
    row('included', '#' + (i + 1), n + ' B · ' + tr('Batch ', '批次 ') + batches.length)
  }
  file('batches.json', batches)
  file(
    'budget.json',
    batches.map((items) => ({
      items,
      remaining: d.limit - items.reduce((sum, i) => sum + d.sizes[i], 0),
    })),
  )
  return { batches }
}

// UTF-8 JSONL can split inside a code point. Corrupt records stay isolated.
async function* lines(blob, chunk = 262144) {
  const decoder = new TextDecoder('utf8', { fatal: true })
  let pieces = [],
    bytes = 0
  function append(a) {
    bytes += a.length
    if (bytes <= 8388608) pieces.push(a)
  }
  function finish() {
    try {
      if (bytes > 8388608) return '\0'
      const a = new Uint8Array(bytes)
      let at = 0
      for (const p of pieces) {
        a.set(p, at)
        at += p.length
      }
      return decoder.decode(a)
    } catch {
      return '\0'
    } finally {
      pieces = []
      bytes = 0
    }
  }
  for (let i = 0; i < blob.size; i += chunk) {
    const a = new Uint8Array(await blob.slice(i, i + chunk).arrayBuffer())
    let start = 0
    for (let j = 0; j < a.length; j++)
      if (a[j] === 10) {
        append(a.subarray(start, j))
        yield finish()
        start = j + 1
      }
    if (start < a.length) append(a.subarray(start))
  }
  if (bytes) yield finish()
}
async function zip(files) {
  const enc = new TextEncoder(),
    local = [],
    entries = [],
    seen = new Set()
  let offset = 0,
    central = 0
  function header(...fields) {
    const buf = new Uint8Array(fields.reduce((sum, f) => sum + (Array.isArray(f) ? 4 : 2), 0))
    const d = new DataView(buf.buffer)
    let i = 0
    for (const f of fields)
      if (Array.isArray(f)) {
        d.setUint32(i, f[0], true)
        i += 4
      } else {
        d.setUint16(i, f, true)
        i += 2
      }
    return buf
  }
  const crcTable = Uint32Array.from({ length: 256 }, (_, n) => {
    for (let i = 0; i < 8; i++) n = (n >>> 1) ^ (n & 1 ? 0xedb88320 : 0)
    return n
  })
  for (const [key, value] of Object.entries(files)) {
    const name = enc.encode(key),
      id = key.normalize('NFC').toLowerCase()
    if (
      seen.has(id) ||
      name.length > 4096 ||
      seen.size >= 10000 ||
      key
        .split('/')
        .some(
          (s) => !s || /[. ]$|[\\:<>"?*|\x00-\x1f]|^(con|aux|prn|nul|com\d|lpt\d)(\.|$)/i.test(s),
        )
    )
      throw Error('Invalid archive entry')
    seen.add(id)
    const blob = new Blob([value])
    if (offset + blob.size > 268435456) throw Error('Archive exceeds 256 MiB')
    let crc = -1
    for (let i = 0; i < blob.size; i += 1048576) {
      const a = new Uint8Array(await blob.slice(i, i + 1048576).arrayBuffer())
      for (const byte of a) crc = (crc >>> 8) ^ crcTable[(crc ^ byte) & 255]
    }
    const meta = [20, 2048, 0, 0, 33, [~crc], [blob.size], [blob.size], name.length, 0]
    const l = header([0x04034b50], ...meta),
      c = header([0x02014b50], 20, ...meta, 0, 0, 0, [0], [offset])
    local.push(l, name, blob)
    entries.push(c, name)
    offset += l.length + name.length + blob.size
    central += c.length + name.length
  }
  return new Blob(
    [
      ...local,
      ...entries,
      header([0x06054b50], 0, 0, seen.size, seen.size, [central], [offset], 0),
    ],
    { type: 'application/zip' },
  )
}

function pictureTools(React, h, tr, modified) {
  const [image, setImage] = React.useState(null),
    [zones, setZones] = React.useState([]),
    [mask, toggle] = React.useState(false)
  const ref = React.useRef(null),
    start = React.useRef(null)
  const paint = (canvas, boxes, preview) => {
    canvas.width = image.width
    canvas.height = image.height
    const g = canvas.getContext('2d')
    g.drawImage(image, 0, 0)
    for (const { x, y, w, h, hide } of boxes)
      if (hide) {
        g.fillStyle = '#000'
        g.fillRect(x, y, w, h)
      }
    if (preview) {
      g.lineWidth = Math.max(2, image.width / 340)
      g.strokeStyle = '#087cef'
      g.font = 'bold ' + Math.max(16, image.width / 36) + 'px sans-serif'
      boxes
        .filter((b) => !b.hide)
        .forEach(({ x, y, w, h }, i) => {
          g.strokeRect(x, y, w, h)
          g.fillStyle = '#0757bf'
          g.fillText(String(i + 1), x + 6, y + Math.max(20, image.width / 32))
        })
    }
  }
  React.useEffect(() => {
    if (ref.current && image) paint(ref.current, zones, true)
  }, [image, zones])
  React.useEffect(() => () => image?.close(), [image])
  function point(e) {
    const c = ref.current,
      r = c.getBoundingClientRect()
    return [
      Math.floor(Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)) * c.width),
      Math.floor(Math.min(1, Math.max(0, (e.clientY - r.top) / r.height)) * c.height),
    ]
  }
  function box(e) {
    const [x, y] = start.current,
      [a, b] = point(e)
    return {
      x: Math.min(x, a),
      y: Math.min(y, b),
      w: Math.abs(a - x),
      h: Math.abs(b - y),
      hide: mask,
    }
  }
  async function open(file) {
    if (!['image/png', 'image/jpeg'].includes(file.type) || file.size > 33554432) throw Error()
    const bitmap = await createImageBitmap(file)
    if (bitmap.width * bitmap.height > 24000000 || Math.max(bitmap.width, bitmap.height) > 24576) {
      bitmap.close()
      throw Error()
    }
    setImage(bitmap)
    setZones([])
    toggle(false)
  }
  const panel =
    image &&
    h(
      'div',
      null,
      h(
        'div',
        { className: 'bar' },
        h('button', { onClick: () => toggle(false), 'aria-pressed': !mask }, tr('Crop', '选区')),
        h(
          'button',
          { onClick: () => toggle(true), 'aria-pressed': mask },
          tr('Redact', '实色遮挡'),
        ),
        h(
          'button',
          {
            onClick: () => {
              setZones(zones.slice(0, -1))
              modified()
            },
          },
          tr('Undo', '撤销'),
        ),
        zones.filter((z) => !z.hide).length + tr(' selected', ' 个选区'),
      ),
      h(
        'div',
        { style: { maxHeight: '25vh', overflow: 'auto' } },
        h('canvas', {
          ref,
          style: { width: '100%', touchAction: 'none', cursor: 'crosshair' },
          onPointerDown: (e) => {
            start.current = point(e)
            ref.current.setPointerCapture(e.pointerId)
          },
          onPointerMove: (e) => {
            if (start.current) paint(ref.current, [...zones, box(e)], true)
          },
          onPointerCancel: () => {
            start.current = null
            paint(ref.current, zones, true)
          },
          onPointerUp: (e) => {
            if (!start.current) return
            const z = box(e)
            start.current = null
            if (z.w && z.h && zones.length < 80) {
              setZones([...zones, z])
              modified()
            } else paint(ref.current, zones, true)
          },
        }),
      ),
    )
  async function exportAll() {
    const selected = zones.filter((z) => !z.hide)
    if (!selected.length || selected.reduce((n, z) => n + z.w * z.h, 0) > 48000000)
      throw Error(tr('Select a smaller area first.', '请先圈选适当大小的区域。'))
    const canvas = document.createElement('canvas'),
      out = []
    paint(canvas, zones, true)
    async function encode(x, y, w, h, k = 1) {
      const c = document.createElement('canvas')
      c.width = Math.max(1, Math.floor(w * k))
      c.height = Math.max(1, Math.floor(h * k))
      c.getContext('2d').drawImage(canvas, x, y, w, h, 0, 0, c.width, c.height)
      const b = await new Promise((done) => c.toBlob(done, 'image/png'))
      if (!b) throw Error()
      out.push(b)
    }
    await encode(
      0,
      0,
      image.width,
      image.height,
      Math.min(1, 1440 / Math.max(image.width, image.height)),
    )
    paint(canvas, zones, false)
    for (const z of selected) await encode(z.x, z.y, z.w, z.h)
    return out
  }
  return {
    panel,
    open,
    ready: !!image,
    exportAll,
    reset() {
      setImage(null)
      setZones([])
    },
  }
}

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

return workshop(require,{"id":"lx-focus-crop-sheet","identity":"LXFocusCropSheet","title":["Screenshot focus sheets","超限长截图重点导出"],"intro":["Select regions, mask sensitive areas and group image exports by measured payload.","圈选长截图重点区域，添加实色遮挡，按实际编码体积分批导出。"],"detail":["Choose a PNG or JPEG and drag on it. Switch to Mask to cover pixels. The limit is Base64 bytes, excluding request headers. Inspect every export.","选 PNG 或 JPEG 后拖动圈选，切换到遮挡可覆盖像素。上限为 Base64 字节，不含请求头。发送前检查导出图。"],"command":"lxshotcrop","n":108,"heading":["Screenshot focus sheets help","超限长截图重点导出用法"],"path":"M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6M7 8h10v8H7z","tone":"#006373","states":{"recovered":["Recovered","已抢救"],"invalid":["Invalid","损坏"],"gap":["Gap","不连续"],"duplicate":["Duplicate","重复"],"verified":["Verified","相符"],"missing":["Missing","缺失"],"changed":["Changed","内容不同"],"extra":["Extra","额外"],"matched":["Matched","匹配"],"included":["Selected","入选"],"same":["Identical","同内容"],"collision":["Collision","路径冲突"],"conflict":["Conflict","冲突"],"copy":["Copy","补件"],"stale":["Different","不一致"],"present":["Present","已收录"],"common":["Shared","通用"],"split":["Split","分开"],"unknown":["Unknown","未知"],"blocked":["Blocked","受限"],"removed":["Removed","移除"],"upstream":["Upstream","上游"],"kept":["Local","本地"],"active":["Active","已生效"],"busy":["In-use","占用中"],"restart":["Restart","待重启"],"retry":["Retry","待复核"],"review":["Review","人工确认"],"done":["Done","已完成"],"repeat":["Repeat","连续失败"],"single":["Single","单次失败"],"measured":["Timed","已计时"],"total":["Total","总计"],"capacity":["Capacity","容量"],"assigned":["Assigned","已归属"],"overlap":["Overlap","重叠"],"independent":["Separate","独立"],"nested":["Absent","缺少嵌套仓"],"uninitialized":["Uninitialized","未初始化"],"mismatch":["Mismatch","指针不符"],"deleted":["Deleted","已删除"],"ignored":["Ignored","已忽略"],"found":["Found","已找到"],"unseen":["Unseen","未检出"],"fixed":["Revised","已修订"],"ambiguous":["Ambiguous","多处命中"]},"sample":{"limit":1200000,"sizes":[235700,982000,143001]},"verb":"demo","noInput":true,"hint":["",""],"action":["Run","运行"],"version":"0.5.0","retain":["Only language is saved.","仅保存语言。"],"limits":["Choose a PNG or JPEG and drag on it. Switch to Mask to cover pixels. The limit is Base64 bytes, excluding request headers. Inspect every export.","选 PNG 或 JPEG 后拖动圈选，切换到遮挡可覆盖像素。上限为 Base64 字节，不含请求头。发送前检查导出图。"]},"[data-lx-panel=\"lx-focus-crop-sheet\"] {\n  flex: none;\n  display: block;\n  width: 100%;\n  min-width: 0;\n  box-sizing: border-box;\n  color-scheme: light dark;\n  --ink: light-dark(#102649, #f3f8ff);\n  --bg: light-dark(#fff, #0a1527);\n  --wash: light-dark(#edf5ff, #132949);\n  --mark: light-dark(#144fa6, #92c6ff);\n  --edge: color-mix(in srgb, var(--ink) 18%, transparent);\n  background: var(--bg);\n  color: var(--ink);\n  font:\n    14px/1.5 system-ui,\n    sans-serif;\n  border: 1px solid var(--edge);\n  border-radius: 12px;\n  max-height: 60vh;\n  overflow: auto;\n  box-shadow: 0 4px 16px #001b5510;\n  margin: 4px auto;\n  overflow-wrap: anywhere;\n}\n[data-lx-panel=\"lx-focus-crop-sheet\"] * {\n  box-sizing: border-box;\n}\n[data-lx-panel=\"lx-focus-crop-sheet\"] .inside {\n  padding: 12px 16px;\n}\n[data-lx-panel=\"lx-focus-crop-sheet\"] .bar {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  flex-wrap: wrap;\n  margin: 8px 0;\n}\n[data-lx-panel=\"lx-focus-crop-sheet\"] header.bar {\n  padding: 9px 16px;\n  border-bottom: 1px solid var(--edge);\n  background: var(--wash);\n  margin: 0;\n}\n[data-lx-panel=\"lx-focus-crop-sheet\"] b {\n  font-weight: 650;\n  letter-spacing: 0.015em;\n}\n[data-lx-panel=\"lx-focus-crop-sheet\"] strong {\n  font-size: 16px;\n  flex: 1;\n  min-width: 150px;\n}\n[data-lx-panel=\"lx-focus-crop-sheet\"] small {\n  font-size: 12px;\n  color: var(--mark);\n}\n[data-lx-panel=\"lx-focus-crop-sheet\"] button,[data-lx-panel=\"lx-focus-crop-sheet\"] .pick,[data-lx-panel=\"lx-focus-crop-sheet\"] input,[data-lx-panel=\"lx-focus-crop-sheet\"] textarea {\n  background: var(--bg);\n  border: 1px solid var(--edge);\n  color: var(--ink);\n  border-radius: 7px;\n  padding: 6px 10px;\n  font: inherit;\n  line-height: 1.4;\n  max-width: 100%;\n  min-width: 0;\n}\n[data-lx-panel=\"lx-focus-crop-sheet\"] button,[data-lx-panel=\"lx-focus-crop-sheet\"] .pick {\n  cursor: pointer;\n  font-weight: 550;\n  display: inline-block;\n}\n[data-lx-panel=\"lx-focus-crop-sheet\"] button:enabled:hover,[data-lx-panel=\"lx-focus-crop-sheet\"] .pick:hover,[data-lx-panel=\"lx-focus-crop-sheet\"] button[aria-pressed=true] {\n  color: var(--mark);\n  border-color: currentColor;\n  background: var(--wash);\n}\n[data-lx-panel=\"lx-focus-crop-sheet\"] button:disabled {\n  opacity: 0.55;\n  cursor: wait;\n}\n[data-lx-panel=\"lx-focus-crop-sheet\"] button.main {\n  background: #1753ad;\n  color: white;\n  border-color: transparent;\n}\n[data-lx-panel=\"lx-focus-crop-sheet\"] :focus-visible,[data-lx-panel=\"lx-focus-crop-sheet\"] .pick:focus-within {\n  outline: 2px solid var(--mark);\n  outline-offset: 1px;\n}\n[data-lx-panel=\"lx-focus-crop-sheet\"] .pick input {\n  position: absolute;\n  width: 1px;\n  height: 1px;\n  opacity: 0;\n}\n[data-lx-panel=\"lx-focus-crop-sheet\"] textarea {\n  width: 100%;\n  height: 100px;\n  resize: vertical;\n  font:\n    13px/1.45 ui-monospace,\n    Consolas,\n    monospace;\n  display: block;\n  margin: 8px 0;\n}\n[data-lx-panel=\"lx-focus-crop-sheet\"] input[type=number] {\n  width: 92px;\n  margin-left: 5px;\n}\n[data-lx-panel=\"lx-focus-crop-sheet\"] .rows {\n  user-select: text;\n  max-height: 29vh;\n  overflow: auto;\n  margin-top: 8px;\n}\n[data-lx-panel=\"lx-focus-crop-sheet\"] .item {\n  border-bottom: 1px solid var(--edge);\n  display: grid;\n  grid-template-columns: 1fr 1.6fr 2fr;\n  gap: 10px;\n  padding: 7px 3px;\n  align-items: center;\n  font-variant-numeric: tabular-nums;\n}\n[data-lx-panel=\"lx-focus-crop-sheet\"] .item b {\n  color: var(--mark);\n}\n[data-lx-panel=\"lx-focus-crop-sheet\"] .chip {\n  padding: 3px 8px;\n  border-radius: 6px;\n  background: var(--wash);\n  color: var(--mark);\n  font-variant-numeric: tabular-nums;\n}\n[data-lx-panel=\"lx-focus-crop-sheet\"] .track {\n  background: var(--wash);\n  height: 9px;\n  border-radius: 3px;\n}\n[data-lx-panel=\"lx-focus-crop-sheet\"] .track span {\n  display: block;\n  height: 100%;\n  border-radius: 3px;\n  background: light-dark(#0072b2, #56b4e9);\n}\n[data-lx-panel=\"lx-focus-crop-sheet\"] [role=alert] {\n  color: var(--mark);\n  font-weight: 600;\n}\n[data-lx-panel=\"lx-focus-crop-sheet\"] details summary {\n  cursor: pointer;\n  color: var(--mark);\n  padding: 5px 0;\n}\n")
}})

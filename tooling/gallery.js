const list = JSON.parse(document.getElementById('data').textContent)
const $ = (s) => document.querySelector(s)
const key = 'LXDSHPlugins.catalog.language'
const root = 'https://github.com/xytlx/LXDSHPlugins'
const releaseBase = version => root + '/releases/download/v' + version + '/'
let lang = 0
try {
  lang = localStorage.getItem(key) === 'zh-CN' ? 1 : 0
} catch {}
const t = (en, zh) => (lang ? zh : en)
let full = false
const findHash = () => list.findIndex((p) => '#' + p.id === location.hash)
let selected = Math.max(0, findHash()),
  shown = []
const input = $('#find'),
  filter = $('#category'),
  recent = $('#new-only')
const topics = [
  ['Text & data', '文本与数据'],
  ['Delivery & Office', '交付与办公文档'],
  ['Installation & profiles', '安装与配置'],
  ['Skills & tools', '技能与工具'],
  ['Sessions & context', '会话与上下文'],
  ['Jobs & collaboration', '任务与协作'],
  ['Usage & performance', '用量与性能'],
  ['Git & translation', 'Git 与双语交付'],
  ['Tools and data', '工具与能力'],
  ['Documents and rendering', '文档与渲染'],
  ['Skill packs', '技能包'],
  ['Workflows and automation', '工作流与自动化'],
  ['Git and code review', 'Git 与代码评审'],
  ['Dashboards', '仪表盘'],
]
const resetFilters = () => {
  input.value = ''
  filter.value = 'all'
  recent.checked = false
}
function link(node, url) {
  node.href = url
  node.target = '_blank'
  node.rel = 'noopener noreferrer'
}
function active() {
  for (const item of document.querySelectorAll('.item')) {
    if (+item.dataset.index === selected) item.setAttribute('aria-current', 'true')
    else item.removeAttribute('aria-current')
  }
}
function setHash() {
  const id = list[selected]?.id
  if (!id || location.hash === '#' + id) return
  try {
    history.replaceState(null, '', '#' + id)
  } catch {}
}
function go(index) {
  if (!shown.includes(index)) return
  selected = index
  full = false
  setHash()
  active()
  render()
  $('#workspace').scrollTop = 0
  const current = $('[aria-current=true]')
  if (current) current.scrollIntoView({ block: 'nearest' })
}
function renderList() {
  const words = input.value.trim().toLowerCase().split(/\s+/u)
  const nav = $('#panels')
  nav.replaceChildren()
  const groups = topics.map((g) => g[lang])
  shown = []
  for (let group = 0; group < groups.length; group++) {
    if (filter.value !== 'all' && filter.value !== String(group)) continue
    let groupShown = false
    list.forEach((p, i) => {
      const txt = [
        p.identity,
        p.id,
        p.command,
        p.version,
        ...topics[p.category],
        '/' + p.command,
        p.no,
        ...p.title,
        ...p.intro,
        ...p.detail,
      ]
        .join(' ')
        .toLowerCase()
      if (
        (recent.checked && p.round !== 4) ||
        p.category !== group ||
        !words.every((w) => txt.includes(w))
      )
        return
      shown.push(i)
      if (!groupShown) {
        const heading = document.createElement('div')
        heading.className = 'group'
        heading.textContent = groups[group]
        nav.append(heading)
        groupShown = true
      }
      const b = document.createElement('button'),
        icon = document.createElement('img')
      icon.alt = ''
      icon.src = p.icon
      icon.width = 30
      icon.height = 30
      b.className = 'item'
      b.dataset.index = i
      const num = document.createElement('span')
      num.className = 'number'
      num.textContent = p.no
      num.setAttribute('aria-hidden', 'true')
      b.append(icon, document.createTextNode(p.title[lang]), num)
      b.title = p.identity
      b.onclick = () => go(i)
      nav.append(b)
    })
  }
  $('#count').textContent = shown.length + ' / ' + list.length
  $('#jump').hidden = shown.length === 0
  $('#reset').hidden = !input.value && filter.value === 'all' && !recent.checked
  const empty = shown.length === 0
  $('#empty').hidden = !empty
  $('article').hidden = empty
  if (!empty && !shown.includes(selected)) {
    selected = shown[0]
    full = false
    setHash()
  }
  active()
}
function capture() {
  const p = list[selected]
  const state = full ? p.help : p.results
  const img = $('#preview')
  img.src = state[lang]
  img.alt = p.title[lang] + ' · ' + (full ? p.detail[lang] : p.scene[lang])
  $('#scene').textContent = full ? p.detail[lang] : p.scene[lang]
  $('#flip').textContent = full ? t('View result', '查看结果') : t('View instructions', '查看用法')
  $('#caption').textContent = t('Live panel · sample data', '实装面板 · 合成样例')
}
function render() {
  if (!shown.length) return
  const p = list[selected],
    i = shown.indexOf(selected)
  $('#status').textContent = ''
  $('#index').textContent = p.no + '  /  ' + p.identity + '  ·  v' + p.version
  $('h1').textContent = p.title[lang]
  $('#intro').textContent = p.intro[lang]
  $('#enlarge').setAttribute('aria-label', t('Enlarge screenshot', '放大截图'))
  $('#zoom-tip').textContent = t('Enlarge', '放大')
  const guide = $('#prep')
  guide.hidden = !p.guide
  guide.replaceChildren()
  if (p.guide) {
    const sample = p.guide[0].join('\n').match(/\x60{3}[^\n]*\n([\s\S]+?)\n\x60{3}/u)?.[1]
    const text = p.guide[lang]
      .join('\n')
      .replace(/\x60{3}[^\n]*\n[\s\S]+?\n\x60{3}/gu, '')
      .replaceAll('\x60', '')
      .trim()
    const note = document.createElement('p')
    note.textContent = text
    guide.append(note)
    if (sample) {
      const code = document.createElement('pre')
      code.textContent = sample
      guide.append(code)
    }
  }
  $('#back').disabled = i === 0
  $('#next').disabled = i === shown.length - 1
  $('#back').setAttribute('aria-label', t('Previous plugin', '上一款'))
  $('#next').setAttribute('aria-label', t('Next plugin', '下一款'))
  $('#download').textContent = t('Download .tgz', '下载 .tgz')
  link($('#sums'), releaseBase(p.version) + 'SHA256SUMS.txt')
  link($('#download'), releaseBase(p.version) + p.name)
  $('#manual').textContent = t('Full guide ↗', '完整说明 ↗')
  link($('#manual'), root + '/blob/v0.5.0/packages/' + p.id + '/README.md')
  $('code').textContent = '/' + p.command + ' help'
  $('#copy').textContent = t('Copy command', '复制命令')
  capture()
  $('#try').textContent = t('Install in DSH Web', '安装到 DSH Web')
  $('#steps').replaceChildren()
  for (const s of [
    t(
      'Download ' + p.name + ' from GitHub to the computer running DSH. Keep the archive intact.',
      '将 ' + p.name + ' 从 GitHub 下载到运行 DSH 的电脑。请保留原包，无需解压。',
    ),
    t(
      'In Plugins, choose third-party installation, enter the absolute path, enable the plugin and restart if requested.',
      '在插件页选择安装第三方插件，填写文件的绝对路径，启用后按提示重启。',
    ),
    t(
      'In a local project, send /' +
        p.command +
        ' help. The panel opens above the composer. Choose the panel language manually.',
      '在本地项目发送 /' +
        p.command +
        ' help。面板出现在输入框上方。插件首次使用英文，可单独切换简体中文。',
    ),
  ]) {
    const item = document.createElement('li')
    item.textContent = s
    $('#steps').append(item)
  }
  $('#example').textContent = t('Example command', '命令示例')
  $('#command').textContent = p.example
  $('#detail').textContent = p.detail[lang]
  $('#limits').textContent = t('Scope and privacy', '适用范围与隐私')
  $('#scope').textContent = p.limits[lang]
  $('#privacy').textContent =
    p.retain[lang] +
    ' ' +
    t(
      'DSH may retain results or include them in model context. Use non-sensitive inputs.',
      'DSH 可能保存结果或将其放入模型上下文，请避开敏感信息。',
    )
  $('#sums').textContent = t('SHA-256 checksums ↗', '下载校验清单 ↗')
  link($('#sums'), releaseBase(list[selected].version) + 'SHA256SUMS.txt')
}
function draw() {
  document.documentElement.lang = t('en', 'zh-CN')
  document.title = t('Plugin library', '插件目录') + ' · LXDSHPlugins'
  $('#subtitle').textContent = t(
    'Independent plugins · DSH Web 0.3.0-rc.5 / 0.4.0-rc.1 · Windows',
    '独立插件 · DSH Web 0.3.0-rc.5 / 0.4.0-rc.1 · Windows',
  )
  $('#language').setAttribute('aria-label', t('Language', '语言'))
  $('#panels').setAttribute('aria-label', t('Plugins', '插件'))
  $('#en').setAttribute('aria-pressed', String(!lang))
  $('#zh').setAttribute('aria-pressed', String(!!lang))
  $('#label').textContent = t('Plugin library', '插件目录')
  input.placeholder = t('Name, task or /command', '搜索名称、用途或命令')
  $('#reset').textContent = t('Reset filters', '清空筛选')
  $('#empty').textContent = t(
    'No match. Try a command or a shorter search.',
    '未找到插件。请改用命令或较短的关键词。',
  )
  $('#jump').textContent = t('Go to plugin details', '跳至插件详情')
  $('#added').textContent = t('Round 4', '第四轮')
  filter.setAttribute('aria-label', t('Category', '分类'))
  const selectedGroup = filter.value || 'all'
  filter.replaceChildren(
    new Option(t('All categories', '全部分类'), 'all'),
    ...topics.map((g, i) => new Option(g[lang], String(i))),
  )
  filter.value = selectedGroup
  renderList()
  render()
  $('[aria-current=true]')?.scrollIntoView({ block: 'nearest' })
}
function change(code) {
  lang = code
  draw()
  try {
    localStorage.setItem(key, t('en', 'zh-CN'))
  } catch {
    $('#status').textContent = t('Language changed for this visit.', '语言切换仅本次有效。')
  }
}
$('#en').onclick = () => change(0)
$('#zh').onclick = () => change(1)
input.oninput = () => {
  renderList()
  render()
  $('#workspace').scrollTop = 0
}
filter.onchange = recent.onchange = input.oninput
$('#jump').onclick = () => {
  if (shown.length) $('#download').focus()
  else input.focus()
}
$('#reset').onclick = () => {
  resetFilters()
  input.focus()
  input.oninput()
}
$('#back').onclick = () => go(shown[shown.indexOf(selected) - 1])
$('#next').onclick = () => go(shown[shown.indexOf(selected) + 1])
$('#flip').onclick = () => {
  full = !full
  capture()
}
$('#copy').onclick = async () => {
  try {
    await navigator.clipboard.writeText($('code').textContent)
    $('#status').textContent = t('Command copied.', '命令已复制。')
  } catch {
    const range = document.createRange()
    range.selectNodeContents($('code'))
    getSelection().removeAllRanges()
    getSelection().addRange(range)
    $('#status').textContent = t(
      'Command selected. Use the copy shortcut.',
      '已选中命令，请使用复制快捷键。',
    )
  }
}
window.addEventListener('hashchange', () => {
  const i = findHash()
  if (i !== -1) {
    resetFilters()
    renderList()
    go(i)
  }
})
draw()
$('[aria-current=true]')?.scrollIntoView({ block: 'nearest' })

function showLarge() {
  const src = $('#preview'),
    box = $('#lightbox'),
    img = $('#large')
  img.src = src.src
  img.alt = src.alt
  $('#shot-name').textContent = list[selected].title[lang]
  $('#close-shot').textContent = t('Close', '关闭')
  box.showModal()
}
$('#enlarge').onclick = showLarge
$('#close-shot').onclick = () => $('#lightbox').close()
$('#lightbox').addEventListener('close', () => $('#large').removeAttribute('src'))

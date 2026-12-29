import { readFile, writeFile, mkdir } from 'node:fs/promises'
const file = (p) => new URL('../' + p, import.meta.url)
const str = (path) => readFile(file(path), 'utf8')
const pic = async (path, type = 'svg+xml') =>
  'data:image/' + type + ';base64,' + (await readFile(file(path))).toString('base64')
const panels = JSON.parse(await str('tooling/panels.json'))
const scenes = JSON.parse(await str('tooling/scenes.json'))
const additions = JSON.parse(await str('tooling/workshop/tools.json')).sort((a,b)=>a.n-b.n)
const categories = [
  0, 1, 2, 2, 3, 0, 0, 0, 0, 1, 3, 3, 5, 6, 6, 5, 4, 3, 4, 1, 4, 4, 4, 4, 1, 5, 5, 5, 6, 4, 6, 6, 6,
  6, 4, 6, 3, 3, 3, 2, 2, 2, 5, 2, 7, 7, 7, 7, 7, 7, 7, 7, 1, 1, 1, 1, 1, 0, 0, 0, 8, 8, 8, 8, 8, 8,
  8, 9, 9, 9, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 10, 11, 11, 11, 11, 11, 11, 12, 12, 12, 12, 12, 12,
  13, 13, 13, 13, 13, 13, 13,
]
const data = []
const release = JSON.parse(await str('package.json')).version
const downloadRoot = 'https://github.com/xytlx/LXDSHPlugins/releases/download/v'
const code = (s) => '\x60' + s + '\x60'
if (panels.length !== 100 || categories.length !== panels.length || scenes.length !== panels.length)
  throw Error('Invalid library')
if (additions.length!==20) throw Error('Missing local workbenches')
panels.push(...additions)
categories.push(2,2,2,2,13,9,9,9,4,4,10,2,11,11,8,12,12,12,13,13)
scenes.push(...additions.map(p=>p.intro))
const fifth = JSON.parse(await str('tooling/resilience/guides.json'))
if (fifth.length !== 5) throw Error('Missing recovery guides')
panels.push(...fifth)
categories.push(8,4,2,11,8)
scenes.push(...fifth.map(p=>[p.actions || 'Enter the command in a local Web session.', '在本地 Web 会话中输入命令。']))
for (const [i, p] of panels.entries()) {
  const id = p.id
  const version = JSON.parse(await str('packages/' + id + '/package.json')).version
  const downloads = downloadRoot + version + '/'
  if (version !== (i<100?'0.4.1':i<120?'0.5.0':release)) throw Error('Unexpected version for ' + id)
  const name = id + '-' + version + '.tgz'
  const base = 'docs/screenshots/' + id + '/'
  const load = (prefix) =>
    Promise.all(['en', 'zh-CN'].map((tag) => pic(base + prefix + tag + '.png', 'png')))
  const command = '/' + p.command
  const example = p.reader
    ? '/lxread open examples/long-line.json\n/lxread next'
    : command + ' ' + p.verb + (p.example ? ' ' + p.example : '')
  const prefix = String(i + 1).padStart(2, '0')
  const card = {
    no: prefix,
    round: i>=120?5:i>=100?4:i >= 60 ? 3 : p.version ? 2 : 1,
    version,
    name,
    id,
    command: p.command,
    identity: p.identity,
    title: p.title,
    intro: p.intro,
    detail: p.detail,
    guide: p.guide,
    scene: scenes[i],
    category: categories[i],
    example,
    retain: p.retain || [
      'The reading position expires after ten minutes. Stop clears the current position.',
      '阅读位置 10 分钟后失效，停止可清除当前进度。',
    ],
    limits: p.limits || [
      'Use local UTF-8 text files. Close the panel to hide it, or stop to forget the position. Reopen a file that has changed.',
      '适用本地 UTF-8 文本。关闭面板可隐藏，停止会清除进度。文件变化后请重新打开。',
    ],
    icon: await pic('packages/' + id + '/assets/icon.svg'),
    results: await load(''),
    help: await load('help-'),
  }
  data.push(card)
  if (i>=120) {
    const fileGuide = [
      '# ' + p.identity + ' · ' + p.title.join(' / '),
      '[Download / 下载](' + downloads + name + ') · [Setup / 配置与限制](../packages/' + id + '/README.md) · [All plugins / 插件目录](../README.md)',
      code(command+' help') + ' · Windows · DSH Web 0.3.0-rc.5 / 0.4.0-rc.1 / 0.4.0-rc.2 / 0.4.1-alpha.1',
      p.intro[0]+' '+p.detail[0]+' '+p.limits[0]+' '+p.retain[0]+' Provided as is, without warranty. Back up and check your results.',
      '!['+p.title[0]+'](screenshots/'+id+'/en.png)',
      p.intro[1]+p.detail[1]+p.limits[1]+p.retain[1]+'本工具按现状提供，不作保证，操作前请备份并核对结果。',
      '!['+p.title[1]+'](screenshots/'+id+'/zh-CN.png)',
    ]
    await writeFile(file('docs/'+id+'.md'),fileGuide.join('\n\n')+'\n')
    continue
  }
  if (p.reader) continue
  const sections = [
    '# ' + p.identity + ' · ' + p.title.join(' / '),
    '',
    '[Download / 下载 ' +
      code('.tgz') +
      '](' +
      downloads +
      name +
      ') · [Full instructions / 安装与卸载](../packages/' +
      id +
      '/README.md) · [All plugins / 全部插件](../README.md)',
    '',
    '## English',
    '',
    p.intro[0] + ' ' + p.detail[0],
    '',
    'Send ' +
      code(command + ' help') +
      ' in a local session. Replace example inputs with your own.',
    '',
    '\x60\x60\x60text',
    example,
    ...(p.extra || []).map((x) => command + ' ' + x[0] + '    # ' + x[1]),
    '\x60\x60\x60',
    '',
    '![Instructions in DSH Web](screenshots/' + id + '/help-en.png)',
    '',
    ...(i < 60 || !p.guide ? [] : [...p.guide[0], '']),
    scenes[i][0],
    '',
    '![' + p.title[0] + ' in DSH Web](screenshots/' + id + '/en.png)',
    '',
    p.limits[0] + ' ' + p.retain[0],
    '',
    '## 简体中文',
    '',
    p.intro[1] + p.detail[1],
    '',
    '在本地会话输入 ' +
      code(command + ' help') +
      '，点击「简体中文」。请将示例参数替换为自己的输入。',
    '',
    '\x60\x60\x60text',
    example,
    ...(p.extra || []).map((x) => command + ' ' + x[0] + '    # ' + x[2]),
    '\x60\x60\x60',
    '',
    '![插件用法](screenshots/' + id + '/help-zh-CN.png)',
    '',
    ...(i < 60 || !p.guide ? [] : [...p.guide[1], '']),
    scenes[i][1],
    '',
    '![' + p.title[1] + '实装效果](screenshots/' + id + '/zh-CN.png)',
    '',
    p.limits[1] + p.retain[1],
    '',
    ...(id === 'lx-job-departure'
      ? [
          'In 0.4.0-rc.1 a command can be running in the foreground without appearing here. Refresh after it moves to the background.',
          '',
          '在 0.4.0-rc.1 中，前台运行的任务可能尚未列入清单，请在转入后台后刷新。',
          '',
          '![Empty job list](screenshots/lx-job-departure/initial-en.png)',
          '![后台作业清单为空](screenshots/lx-job-departure/initial-zh-CN.png)',
          '',
        ]
      : []),
    'Windows · DSH Web ' +
      '0.4.0-rc.1' +
      ' · Synthetic local samples / 合成本地样例',
    '',
  ]
  await writeFile(file('docs/' + id + '.md'), sections.join('\n'))
}
const substitutions = {
  ICON: await pic('icon.svg'),
  STYLE: await str('tooling/gallery.css'),
  SCRIPT: await str('tooling/gallery.js'),
  DATA: JSON.stringify(data).replaceAll('<', '\\u003c'),
}
const html = (await str('tooling/gallery.html')).replace(
  /@@(ICON|STYLE|SCRIPT|DATA)@@/gu,
  (_, key) => substitutions[key],
)
await mkdir(file('dist/'), { recursive: true })
await writeFile(file('dist/LXDSHPlugins.html'), html)
console.log('Built ' + data.length + ' guides and the offline gallery.')

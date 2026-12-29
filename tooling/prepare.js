// Emit everything the Host needs. No lifecycle scripts or dependency installs.
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { artifact } from './web-dock.js'
import panels from './panels.json' with { type: 'json' }
const root = new URL('../', import.meta.url)
const repo = (path) => new URL(path, root)
const read = (path) => readFile(repo(path), 'utf8')
const json = (value) => JSON.stringify(value, null, 2) + '\n'
import release from '../package.json' with { type: 'json' }
const version = '0.3.0-rc.5 || 0.4.0-rc.1'
export function packageVersion(p) {
  // Panel versions describe the presentation contract. The release owns all package versions.
  return release.version
}
export async function make(panel) {
  const id = panel.id
  if (!/^lx-[a-z0-9-]+$/.test(id)) throw Error('Invalid package id')
  const dest = 'packages/' + id + '/'
  const put = (p, data) => writeFile(repo(dest + p), data)
  for (const folder of ['src', 'assets', 'locale'])
    await mkdir(repo(dest + folder + '/'), { recursive: true })
  await put('src/client.js', artifact(panel))
  if (panel.reader) {
    const pkg = JSON.parse(await read(dest + 'package.json'))
    await put('package.json', json({ ...pkg, version: release.version }))
    return
  }
  const modules = [
    'host',
    'user-command',
    'kit',
    ...(panel.files ? ['workspace', 'file-tool'] : []),
    ...(panel.history ? ['history'] : []),
    ...(panel.shared || []),
  ]
  if (modules.some((m) => !/^[a-z][a-z0-9-]*$/u.test(m))) throw Error('Invalid module')
  for (const mod of modules)
    await put(
      'src/' + (mod === 'host' ? 'index' : mod) + '.js',
      await read(
        'tooling/runtime/' +
          mod +
          '.js',
      ),
    )
  await put(
    'src/profile.js',
    '// Generated from tooling/panels.json\nexport default ' + json(panel),
  )
  await put('LICENSE', await read('LICENSE'))
  await put('cordis.patch.yml', '- insert:\n    - id: ' + id + '\n      name: ' + id + '\n')
  const peers = { '@deepseek-ai/dsh-storage-domain': version, zod: '^4.0.0' }
  if (panel.files) peers['@deepseek-ai/dsh-tools'] = version
  if (panel.timeUtility) peers['@deepseek-ai/dsh-util-time'] = version
  const meta = {
    name: id,
    version: packageVersion(panel),
    type: 'module',
    description: panel.intro[0],
    author: 'xytlx',
    license: 'MIT',
    keywords: ['dsh-plugin', 'deepseek-harness', panel.command],
    engines: { dsh: version },
    exports: {
      '.': './src/index.js',
      './client': './src/client.js',
      './icon': './assets/icon.svg',
      './locale/*.json': './locale/*.json',
    },
    files: [
      'src/index.js',
      'src/feature.js',
      'src/profile.js',
      'src/client.js',
      ...modules.slice(1).map((m) => 'src/' + m + '.js'),
      ...(panel.modules || []).map((m) => 'src/' + m + '.js'),
      'cordis.patch.yml',
      'locale/en.json',
      'locale/zh.json',
      'assets/icon.svg',
      'README.md',
      'LICENSE',
    ],
    dsh: {
      client: {
        platform: 'web',
        immediately: true,
        inject: ['@deepseek-ai/dsh-client-ui-conversation', '@deepseek-ai/dsh-client-ui-commands'],
      },
      bundle: { patch: './cordis.patch.yml' },
    },
    peerDependencies: peers,
    peerDependenciesMeta: Object.fromEntries(
      Object.keys(peers).map((k) => [k, { optional: true }]),
    ),
  }
  await put('package.json', json(meta))
  const tone = panel.tone || '#204b69'
  const vector =
    '<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 36 36">\n' +
    '  <rect x="1" y="1" width="34" height="34" rx="9" fill="' +
    tone +
    '"/>\n' +
    '  <path d="' +
    panel.path +
    '" transform="translate(6 6)" stroke="#f5fffe" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75"/>\n</svg>\n'
  await put('assets/icon.svg', vector)
  for (const [i, code] of ['en', 'zh'].entries()) {
    const description =
      panel.intro[i] +
      (i ? ' 输入 ' : ' Use ') +
      '/' +
      panel.command +
      ' help' +
      (i ? ' 查看用法。' : '.')
    await put(
      'locale/' + code + '.json',
      json({ meta: { title: panel.identity + ' · ' + panel.title[i], description } }),
    )
  }
  await put('README.md', manual(panel))
}
function manual(p) {
  const c = '/' + p.command
  const acts = (index) =>
    (p.extra || []).map(([v, en, zh]) => '- \x60' + c + ' ' + v + '\x60 — ' + (index ? zh : en))
  const lines = [
    '# ' + p.identity,
    '',
    '## ' + p.title[0],
    '',
    p.intro[0] + ' ' + p.detail[0],
    '',
    '### Try it in DSH Web',
    '',
    '1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded \x60' +
      p.id +
      '-' +
      packageVersion(p) +
      '.tgz\x60 intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.',
    '2. In a local project, send \x60' +
      c +
      ' help\x60. The result panel opens above the composer. ' +
      (p.noInput
        ? 'Choose **' + p.action[0] + '**.'
        : 'Enter the requested input and choose **' + p.action[0] + '**.'),
    '3. Use **English** or **简体中文** in the panel. The command equivalents are \x60' +
      c +
      ' en\x60 and \x60' +
      c +
      ' zh-CN\x60. The first run uses English. If the preference cannot be saved it lasts until reload.',
    '',
    'Example command. ' +
      (p.noInput ? 'No input needed.' : 'Replace the sample with your own input.'),
    '',
    '\x60\x60\x60text',
    c + ' ' + p.verb + (!p.noInput && p.example ? ' ' + p.example : ''),
    '\x60\x60\x60',
    '',
    ...acts(0),
    '',
    p.limits[0],
    ...(p.version
      ? [
          '',
          'Copy report writes only the displayed report to your clipboard when you choose it. Use Help and Back to result without rerunning the check. Use the sample only with suitable local inputs.',
        ]
      : []),
    ...(!p.version ? ['', 'Copy report copies the current result only when selected.'] : []),
    ...(p.guide ? ['', ...p.guide[0]] : []),
    '',
    ...(p.files
      ? [
          'The agent can also use \x60' +
            p.tool +
            '\x60 with one string field, \x60input\x60. This uses the active Host tool pipeline. Use trusted local projects and relative paths only. Links, parent traversal, remote execution targets and unverifiable file versions are refused. This is not protection against all concurrent replacements or hard links.',
          '',
        ]
      : []),
    'The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. ' +
      p.retain[0],
    '',
    'If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall \x60' +
      p.id +
      '\x60 from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.',
    '',
    '## 简体中文 · ' + p.title[1],
    '',
    p.intro[1] + p.detail[1],
    '',
    '### 安装与使用',
    '',
    '1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 \x60' +
      p.id +
      '-' +
      packageVersion(p) +
      '.tgz\x60。在插件页用绝对路径安装第三方插件并启用，按提示重启。',
    '2. 打开本地项目，发送 \x60' +
      c +
      ' help\x60。输入框上方会显示面板。' +
      (p.noInput ? '点击' : '按提示填写参数后点击') +
      '「' +
      p.action[1] +
      '」。',
    '3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 \x60' +
      c +
      ' zh-CN\x60 或 \x60' +
      c +
      ' en\x60。偏好保存在当前配置，保存失败时只在本次启用期间生效。',
    '',
    '示例命令' + (p.noInput ? '无需参数。' : '中的参数请换成自己的输入。'),
    '',
    '\x60\x60\x60text',
    c + ' ' + p.verb + (!p.noInput && p.example ? ' ' + p.example : ''),
    '\x60\x60\x60',
    '',
    ...acts(1),
    '',
    p.limits[1],
    ...(p.version
      ? [
          '',
          '点「复制报告」才会将当前报告写入剪贴板。「帮助」和「返回结果」不会重复执行。示例需要相应本地数据。',
        ]
      : []),
    ...(!p.version ? ['', '仅在点击「复制报告」时写入当前结果。'] : []),
    ...(p.guide ? ['', ...p.guide[1]] : []),
    '',
    ...(p.files
      ? [
          '助手也可以调用 \x60' +
            p.tool +
            '\x60，参数 \x60input\x60 为字符串。通过宿主工具权限管线，只使用可信本地项目和相对路径。拒绝链接、上级目录、远端主机和元数据无法核实的文件。不能排除全部并发替换或硬链接别名。',
          '',
        ]
      : []),
    '插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。' +
      p.retain[1],
    '',
    '检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 \x60' +
      p.id +
      '\x60，按提示重启。之前的本机偏好与会话记录可能保留。',
    '',
    '[MIT license](LICENSE) · Independent community plugin / 独立社区插件',
  ]
  return lines.join('\n').replace(/\n{3,}/g, '\n\n') + '\n'
}
export async function prepareAll() {
  const unique = new Set()
  for (const p of panels) {
    for (const key of [p.id, p.command, ...(p.tool ? [p.tool] : [])]) {
      if (unique.has(key)) throw Error('Duplicate ' + key)
      unique.add(key)
    }
    await make(p)
  }
}

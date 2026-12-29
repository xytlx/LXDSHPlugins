import { readFile, writeFile } from 'node:fs/promises'
import tools from './tools.json' with { type: 'json' }
import { make } from '../prepare.js'
const read = (path) => readFile(new URL(path, import.meta.url), 'utf8')
const json = (d) => JSON.stringify(d, null, 2) + '\n'
for (const p of tools) {
  const n = p.n
  const put = (path, value) =>
    writeFile(new URL('../../packages/' + p.id + '/' + path, import.meta.url), value)
  const get = (path) => read('../../packages/' + p.id + '/' + path)
  const modules = n === 110 ? ['lines', 'read-log'] : n === 104 ? ['restore'] : []
  await make({ ...p, modules, allowEmpty: true })
  const kernel = (await read('kernel.js')) + '\n' + (await read(n + '.js'))
  const code =
    kernel +
    '\n' +
    (await read('files.js')) +
    '\n' +
    (n === 108 ? await read('image.js') : '') +
    '\n' +
    (await read('client.js'))
  const css = (await read('workshop.css')).replaceAll('@self', '[data-lx-panel="' + p.id + '"]')
  await put(
    'src/client.js',
    '// Generated from tooling/workshop\nwindow.__ModuleLoader__.load({id:' +
      JSON.stringify(p.id) +
      ',factory(require){\n' +
      code.replace(/^export /gm, '') +
      '\nreturn workshop(require,' +
      JSON.stringify(p) +
      ',' +
      JSON.stringify(css) +
      ')\n}})\n',
  )
  await put(
    'src/feature.js',
    "import p from './profile.js'\n" +
      kernel +
      '\nexport const run=(data,options)=>execute(solve,data,options)\n' +
      'export function create(){return async()=>{\n' +
      '  const [en,zh]=await Promise.all([run(p.sample),run(p.sample,{zh:true})])\n' +
      "  return {head:p.title,rows:en.rows.slice(0,12).map(([k],j)=>[en,zh].map((v,i)=>[p.states[k][i],...v.rows[j].slice(1)].join(' · ')))}\n}}\n",
  )
  for (const m of modules)
    await put(
      'src/' + m + '.js',
      m === 'lines'
        ? (await read('files.js')).split('export async function zip')[0]
        : await read(m + '.js'),
    )
  if (n === 111) {
    const meta = JSON.parse(await get('package.json'))
    meta.files.push('skills/skill-review/SKILL.md')
    await (
      await import('node:fs/promises')
    ).mkdir(new URL('../../packages/' + p.id + '/skills/skill-review/', import.meta.url), {
      recursive: true,
    })
    await put('package.json', json(meta))
    await put('skills/skill-review/SKILL.md', await read('SKILL.md'))
  }
  const tips =
    {
      110: [
        'With Node.js 24 in the extracted package run node src/read-log.js COPY.jsonl.zstd. Output goes to stdout. An incomplete frame, failed decoding or a stream over 128 MiB yields no compressed recovery. Records over 8 MiB are marked unreadable.',
        '解包后用 Node.js 24 运行 node src/read-log.js COPY.jsonl.zstd --zh-CN，结果写入标准输出。解压失败、帧残缺或超出 128 MiB 不输出压缩内容，超过 8 MiB 的行标为损坏。',
      ],
      104: [
        'Manifest matches alone do not verify restoration. For a local drill extract the package. Run node src/restore.js SOURCE BACKUP EMPTY with Node.js 24. Use static, trusted, local directories on separate source and backup volumes. The temporary copy is removed. Do not change paths during the test.',
        '清单相同仅证明记录相符。解包后用 Node.js 24 运行 node src/restore.js 源目录 备份目录 独立空目录 --zh-CN。仅使用可信、静止的本地副本，源和备份必须跨卷。工具清理自己新建的临时副本。演练期间请勿改动目录。',
      ],
      109: [
        'Load refs with SHA-256 first, then select a trusted backup folder. The example is a manifest simulation only. Only matching selected bytes are exported. Never open untrusted attachments.',
        '先导入含 SHA-256 的 refs，再选择可信备份目录。示例仅模拟清单，实际导出原件需选择对应文件。不要打开不可信附件。',
      ],
      111: [
        'An optional manual checklist is included at skills/skill-review/SKILL.md. It is not auto-enabled.',
        '随包附 skills/skill-review/SKILL.md 手动排障清单，不会自动启用。',
      ],
      107: [
        'Click the first line then Shift-click the last. For large files use the number fields.',
        '单击首行，按住 Shift 选择末行。长文可直接输入行号。',
      ],
      108: [
        'Use images up to 24 megapixels. The example simulates encoded lengths. Draw and export a local PNG or JPEG for actual crops.',
        '请选择不超过 2400 万像素的图片。示例模拟编码大小。选取本地图片再框选才会导出实际图片。',
      ],
    }[n] || p.detail
  const tgz = p.id + '-' + p.version + '.tgz'
  const manual = [
    '# ' + p.identity + ' · ' + p.title.join(' / '),
    '',
    '[Download / 下载 ' +
      tgz +
      '](https://github.com/xytlx/LXDSHPlugins/releases/download/v' +
      p.version +
      '/' +
      tgz +
      ')',
    '',
    'Windows · DSH Web 0.3.0-rc.5 / 0.4.0-rc.1',
    '',
    p.intro[0],
    p.detail[0],
    '',
    '1. Install the original .tgz by absolute path in Plugins. Enable it and restart when prompted.',
    '2. Open a local project and send /' +
      p.command +
      ' help. Choose Try example, then Edit input to inspect the format. Clear before using your own data.',
    '3. Load or paste the input below, modify values and run. Copy selected rows or export a new ZIP. Review every result before sharing.',
    '',
    tips[0],
    '',
    'First use is English. Select English or 简体中文, or use /' +
      p.command +
      ' zh-CN or /' +
      p.command +
      ' en. Only language is retained by the plugin. DSH may save commands. File processing is local. No independent network calls or automatic changes to the source. If input fails, check types and limits. Disable and uninstall from Plugins to remove it. Previous downloads remain.',
    '',
    '## 简体中文',
    '',
    p.intro[1] + p.detail[1],
    '',
    '1. 插件页用原始 .tgz 绝对路径安装，启用后按提示重启。',
    '2. 在本地项目会话发送 /' +
      p.command +
      ' help，点「试用示例」和「编辑输入」了解格式。导入自己的文件前请清空示例。',
    '3. 参照下方数据填入或导入内容，修改后运行。可复制条目或导出 ZIP，分享前检查内容。',
    '',
    tips[1],
    '',
    '首启英文，可手动选择「简体中文」或 English。插件只记住语言，DSH 可能保留命令。文件在本地处理，不独立联网，不自动修改原件。遇错请核对字段和限制。在插件页停用并卸载，已下载文件保留。',
    '',
    '## Example input / 输入示例',
    '',
    '\x60\x60\x60' + (typeof p.sample === 'string' ? 'text' : 'json'),
    typeof p.sample === 'string' ? p.sample : JSON.stringify(p.sample, null, 2),
    '\x60\x60\x60',
    '',
    '[MIT](LICENSE) · Independent community plugin / 独立社区插件',
    '',
  ]
  await put('README.md', manual.join('\n'))
}

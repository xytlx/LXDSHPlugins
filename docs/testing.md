# Test notes · v0.2.0

[简体中文](#简体中文) · [Sample files and commands](../examples/README.md) · [Download guide](../README.md)

We tested 60 individual archives with **DeepSeek Harness 0.3.0-rc.5**. Tests used the CLI bundled with the Windows desktop release and disposable Web profiles. The browser was Chrome 158 on Windows. The separate offline catalog was also tested in Edge 159. Builds used Node.js 24 and pnpm 11.28.5.

| Check | What we exercised | Result |
| --- | --- | --- |
| Source | File parsing, error recovery, language storage and fallback, package boundaries, Web panels, public samples and docs | 207 tests passed |
| One plugin per Web profile | Composer command, help, English and Simplified Chinese, actual results, keyboard close | 836 checks across 60 archives |
| 60 installed together | First run, restart, disable, re-enable, uninstall, command and tool availability | 1,428 checks with the default setup |
| 60 with synthetic activity | Same sequence, plus background job ownership across sessions and an unknown exit state | 1,431 checks |
| Web with all 60 | Commands, rendered results and help, language changes and retention of input, error recovery where applicable | 840 checks |
| Upgrade and rollback | 20 original packages → 60 → 20 → none | 755 checks |
| Offline gallery | Search, category filters, new plugins, copy, zoom, keyboard, dark mode and both languages | 60 entries and 240 image renders per browser |

The counts include individual assertions in distinct runs. Each original 0.1.0 package was compared byte for byte with its first public download, so its single-install results still apply. All 40 additions were tested on their own. Combined runs used the full set of release archives.

- The 31 Host file tools were exercised in native and programmatic sessions, with a Host denial and a path through a Windows junction. The built-in reader remained available. The first reader also reconstructed a 32,104-byte single-line file in 17 segments.
- The upgrade check installed the original downloads, selected Chinese and saved the version baseline. The comparison then showed 40 additions. The original preferences persisted, new plugins started in English, and removing the additions restored the baseline. We ran the 15 [walkthroughs](../examples/README.md) in that expanded profile.
- The catalog and the two language variants of each panel underwent automated accessibility checks. Automated checks cannot establish full accessibility. The screenshots show real panels with synthetic input, including session events from a test fixture. No live user documents were used.
- The final checks used a local test provider and recorded no model calls. During earlier development, a synthetic job completion had triggered a host wake-up. The test harness blocked the request and isolated the job.

## Reproduce a basic check

1. From the source root run `node tooling/build.js`, `node --test` and `node tooling/catalog.js`. Run `pnpm pack --pack-destination ../../dist` from the chosen package folder. To try the release without building, download its individual archive and verify it against the published checksums.
2. In an isolated DSH Web profile, open the source folder as a local project. Install the intact archive as described in its README. Keep the archive in place.
3. Use the [index](../README.md) to send the help command, switch languages and try a [sample](../examples/README.md). Check an invalid input and correct it. Restart the profile and verify its language.
4. Disable and remove the plugin. Restart if prompted and check the command is gone. Historical messages and stored preferences may remain.

The source tests run without installing DSH. Host integration and browser tests used a separate local harness. Results cover Windows DSH Web on the specified version. We did not test other DSH versions, the native desktop shell, macOS, Linux, remote workspaces, commercial models or arbitrary combinations with third-party plugins. Use non-sensitive files you have permission to process.

## 简体中文

测试使用 Windows 桌面版自带的 DSH **0.3.0-rc.5** 命令行与隔离 Web 配置。插件界面用 Chrome 158 操作。离线目录另用 Edge 159 核对。构建使用 Node.js 24 和 pnpm 11.28.5。

- 207 项源码测试通过。覆盖解析、异常处理、双语偏好和回退、归档边界、面板、公开样例和说明文档。
- 逐款实装的网页检查合计 836 项。首批 20 款与首次公开下载的包逐字节相同，沿用相应单装记录。新增 40 款各自单装。随后用本次全部 60 个包共装，默认配置和含合成后台作业的配置分别通过 1,428 和 1,431 项检查。每组均覆盖首次加载、重启、停用、重新启用和卸载。
- 60 款共装的网页操作通过 840 项检查。使用实际命令和合成数据，验证英文首启、简体中文切换、输入保留、结果及键盘关闭。目录与面板另有自动化无障碍检查，不能保证覆盖所有使用情形。离线目录在两款浏览器中各核对 60 个入口、240 次图片显示。
- 31 个宿主文件工具均覆盖原生和程序化会话、宿主权限拒绝及 Windows 目录联接测试。内置读取工具仍然可用。首款插件还把 32,104 字节的单行文本分成 17 段，拼接结果与原文逐字节相同。
- 升级和回退检查共 755 项。先安装首发 20 款，切换中文并保存版本基线，再添加 40 款。原有偏好保留，新增项首次为英文。版本对比准确列出 40 项新增。此时执行了 [15 个示例](../examples/README.md)。移除新增项后组合与原基线一致，最后卸载其余 20 款。
- 开发时合成作业结束曾触发宿主唤醒，测试程序拦截请求并隔离作业。终验未记录模型调用。所有截图来自插件实际面板，演示数据和会话事件均为合成样例。

复测时先按[中文上手指南](../README.zh-CN.md)核对校验值，用隔离配置安装单款包并打开本仓库源码目录。发送帮助命令，切换语言，运行示例，检查错误恢复和重启记忆。停用、卸载后确认命令消失。会话历史和语言设置可能保留。开发者可在仓库根目录依次执行 `node tooling/build.js`、`node --test`、`node tooling/catalog.js`，再到单款目录执行 `pnpm pack --pack-destination ../../dist`。

源码测试不含独立的宿主与浏览器验收环境。未实测其他 DSH 版本、原生桌面外壳、macOS、Linux、远程工作区、商业模型和任意第三方插件组合。请优先使用有权处理的非敏感副本。

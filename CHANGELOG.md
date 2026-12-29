# LXDSHPlugins

## 0.6.0 · 2026-12-29

Five new Windows DSH Web bundles for cleanup protection, overlapping session recovery, plugin compatibility trials, report delivery and reading large results. [Scope and limits](docs/resilience.md). Existing releases keep their original version and archive links.

新增 121 至 125 号五款插件，覆盖清理防护、会话恢复、升级试验、定时报告与跨主机续读。原有安装包及链接不变。


## v0.4.1

- All 100 packages now use version 0.4.1. Command names and both supported Host versions remain unchanged.
- Cancel an IME candidate with Escape without closing the panel. The original 20 panels now offer explicit copy. The reader copies only the current text segment.
- Switching languages after a rejected command no longer restores an older successful report in the first series.
- Dashboard bars compare like units. Percentages retain a 100% baseline. Missing measurements have a dashed rail. Chart marks use Okabe–Ito blue or sky blue with numeric labels. Updated panel and icon colors.
- 100 个包统一为 0.4.1。保留两版宿主和原有命令。中文组字时按 Esc 可取消候选。第一批插件增加手动复制，续读只复制本段正文。修复参数错误后切换语言可能显示上次成功结果的问题。仪表盘按单位分别计算刻度，明确标示零和缺测值，调整面板和图标配色。

## v0.4.0

- Choose from 100 independent plugins. The 40 additions cover tool results and data, document inspection, six skill packs, automation checks, Git review and seven dashboards.
- [24 local walkthroughs](examples/third/README.md) include synthetic files and the expected first line in each language. Use the **Round 3** filter in the offline gallery to see just the additions.
- Plugins 01–60 retain the exact 0.3.0 files. There is no reinstall step for those packages. Each new package is version 0.4.0. Both groups target DSH Web 0.3.0-rc.5 and 0.4.0-rc.1 on Windows.

新增 40 款，合计 100 款。涵盖工具与数据、文档核查、6 套技能、自动化检查、Git 评审与 7 款仪表盘。离线目录可单独筛选第三轮。[24 组演练](examples/third/README.md)提供合成输入与双语预期结果。前 60 款沿用 0.3.0 原包，无需重装。新插件版本为 0.4.0，两组均适配上述两版宿主。

## v0.3.0

- All 60 independent packages support the two tested DSH Web builds on Windows, 0.3.0-rc.5 and 0.4.0-rc.1. Package names, commands and preference keys stay the same.
- Background checks distinguish foreground work from visible jobs. Local skill lookups discard results when the selected execution host or working folder changes during a lookup.
- The gallery links to one matching 0.3.0 archive per plugin. [Upgrade and recovery](docs/upgrade.md) covers version warnings, retained files and working-directory changes.

60 款插件升级为 0.3.0，每个安装包同时兼容两版宿主。名称、命令和偏好键保持不变。后台作业清单说明前台任务的可见范围，技能查询会再次确认主机与目录。离线目录可按第二轮筛选。[升级和回退说明](docs/upgrade.md#简体中文)包含旧包下载与数据限制。

## v0.2.0

- Added 40 independently installable plugins for session recovery, usage diagnostics, skill and profile review, Git work, translation checks, Office files, Markdown and long copies.
- Added offline task and release filters, two-language screenshots and per-plugin market image declarations. Browsing works offline. Downloads require GitHub access.
- Use the same DSH Web 0.3.0-rc.5 profile on Windows. Choose only the plugins you need. The first 20 packages keep v0.1.0 and can remain installed. To restore your previous selection, disable and uninstall the new additions you enabled. Session history or preferences can remain after removal.

新增 40 款可独立安装的插件，覆盖会话恢复、用量诊断、技能与配置检查、Git、翻译核对、办公文件、Markdown 和长文复制。图文目录增加分类和新增项筛选。每款随仓库提供双语实装图和市场截图声明。阅读目录可离线完成，下载需访问 GitHub。

目标环境仍为 Windows 上的 DSH Web 0.3.0-rc.5。原 20 款沿用 v0.1.0，无需重装。按需安装新增插件即可。回到原组合时，停用并卸载本次添加的插件。之前的会话和设置可能保留。

## v0.1.0

[First release](https://github.com/xytlx/LXDSHPlugins/releases/tag/v0.1.0) with 20 plugins and the original offline gallery.

首批 20 款插件与离线图文目录。

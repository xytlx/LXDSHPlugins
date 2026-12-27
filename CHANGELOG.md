# LXDSHPlugins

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

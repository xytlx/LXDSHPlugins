# LXDSHPlugins

[简体中文](#简体中文) · [All downloads](https://github.com/xytlx/LXDSHPlugins/releases/tag/v0.1.0) · [Offline gallery](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.1.0/LXDSHPlugins.html) · [Checksums](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.1.0/SHA256SUMS.txt) · [Test notes](docs/testing.md)

**20 independent plugins for DeepSeek Harness Web on Windows.** Choose a task in the table, open its screenshots, then download that plugin’s `.tgz`. Version 0.1.0 targets **DSH 0.3.0-rc.5**. This is a community project by xytlx.

1. Keep the archive intact in a stable folder on the computer running DSH. Verify its SHA-256 against the [release list](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.1.0/SHA256SUMS.txt).
2. In the Plugins page, install a third-party plugin from the archive’s absolute path, enable it, and restart the profile if requested.
3. In a local project, send the command from the table. A panel will open above the composer. Choose **简体中文** or **English** there. English is the initial language.

**Try the reader.** With this source folder open as the local project, send `/lxread open examples/long-line.json`, then `/lxread next`. The second segment begins with 🧭 and reaches the end of the [sample file](examples/long-line.json).

## 简体中文

[按实际问题选择插件及查看常见问题](README.zh-CN.md)

**20 款插件各自安装，按需下载。** 适用于 Windows 的 DSH Web **0.3.0-rc.5**。点击插件名称查看中英文简介与实装截图，点击右侧 `.tgz` 获取该插件。也可以[下载离线图文目录](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.1.0/LXDSHPlugins.html)，双击打开后选择「简体中文」。

1. 下载需要的 `.tgz`，放在运行 DSH 的电脑上，保留原包。可用 PowerShell 的 `Get-FileHash` 与[校验清单](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.1.0/SHA256SUMS.txt)核对。
2. 在插件页选择安装第三方插件，填入这个文件的绝对路径。启用后按提示重启。请保留安装文件，后续包管理操作可能需要读取它。
3. 打开本地项目，在会话中发送表中命令。面板出现在输入框上方。首次使用为英文，点击「简体中文」可立即切换。每款插件单独记住语言偏好。

例如，安装第 1 款后，将本仓库作为本地项目打开，发送 `/lxread open examples/long-line.json`，再发送 `/lxread next`。第二段应从完整的 🧭 字符开始，并读到文件结尾。

[查看全部附件](https://github.com/xytlx/LXDSHPlugins/releases/tag/v0.1.0) · [查看实测范围](docs/testing.md#简体中文) · [许可与依赖](RIGHTS.md)

## Plugin index · 插件与截图

| # | Guide and screenshots · 说明与实装图 | Command · 打开面板 | Download · 下载 |
|---|---|---|---|
| 01 | <img src="docs/icons/lx-byte-selvedge.png" width="24" height="24" alt=""> [超长文本续读 · Long text reader](docs/lx-byte-selvedge.md) | `/lxread help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.1.0/lx-byte-selvedge-0.1.0.tgz) |
| 02 | <img src="docs/icons/lx-link-caliper.png" width="24" height="24" alt=""> [交付链接体检 · Delivery link check](docs/lx-link-caliper.md) | `/lxlinks help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.1.0/lx-link-caliper-0.1.0.tgz) |
| 03 | <img src="docs/icons/lx-bundle-ruler.png" width="24" height="24" alt=""> [插件升级前后核对 · Plugin change report](docs/lx-bundle-ruler.md) | `/lxbundles help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.1.0/lx-bundle-ruler-0.1.0.tgz) |
| 04 | <img src="docs/icons/lx-root-clearance.png" width="24" height="24" alt=""> [安装目录重叠预警 · Install folder check](docs/lx-root-clearance.md) | `/lxroots help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.1.0/lx-root-clearance-0.1.0.tgz) |
| 05 | <img src="docs/icons/lx-skill-packing-list.png" width="24" height="24" alt=""> [技能包完整性检查 · Skill package check](docs/lx-skill-packing-list.md) | `/lxskill help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.1.0/lx-skill-packing-list-0.1.0.tgz) |
| 06 | <img src="docs/icons/lx-image-request-size.png" width="24" height="24" alt=""> [图片请求体积预算 · Image request budget](docs/lx-image-request-size.md) | `/lximages help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.1.0/lx-image-request-size-0.1.0.tgz) |
| 07 | <img src="docs/icons/lx-table-intake.png" width="24" height="24" alt=""> [表格导入体检 · Table intake check](docs/lx-table-intake.md) | `/lxtable help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.1.0/lx-table-intake-0.1.0.tgz) |
| 08 | <img src="docs/icons/lx-encoding-scout.png" width="24" height="24" alt=""> [文本编码与换行诊断 · Encoding and line endings](docs/lx-encoding-scout.md) | `/lxencoding help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.1.0/lx-encoding-scout-0.1.0.tgz) |
| 09 | <img src="docs/icons/lx-export-text-check.png" width="24" height="24" alt=""> [导出文本保真核对 · Text fidelity check](docs/lx-export-text-check.md) | `/lxfidelity help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.1.0/lx-export-text-check-0.1.0.tgz) |
| 10 | <img src="docs/icons/lx-deliverable-stamp.png" width="24" height="24" alt=""> [交付文件变化核验 · File change receipt](docs/lx-deliverable-stamp.md) | `/lxreceipt help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.1.0/lx-deliverable-stamp-0.1.0.tgz) |
| 11 | <img src="docs/icons/lx-host-bearing.png" width="24" height="24" alt=""> [执行主机与目录核对 · Host and folder check](docs/lx-host-bearing.md) | `/lxwhere help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.1.0/lx-host-bearing-0.1.0.tgz) |
| 12 | <img src="docs/icons/lx-tool-presence-check.png" width="24" height="24" alt=""> [当前会话工具诊断 · Session tool lookup](docs/lx-tool-presence-check.md) | `/lxwhich help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.1.0/lx-tool-presence-check-0.1.0.tgz) |
| 13 | <img src="docs/icons/lx-job-departure.png" width="24" height="24" alt=""> [后台任务离场检查 · Background job check](docs/lx-job-departure.md) | `/lxjobs help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.1.0/lx-job-departure-0.1.0.tgz) |
| 14 | <img src="docs/icons/lx-tool-latency-log.png" width="24" height="24" alt=""> [工具耗时与失败统计 · Tool timings](docs/lx-tool-latency-log.md) | `/lxtiming help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.1.0/lx-tool-latency-log-0.1.0.tgz) |
| 15 | <img src="docs/icons/lx-model-route-pair.png" width="24" height="24" alt=""> [当前与默认模型核对 · Model route check](docs/lx-model-route-pair.md) | `/lxroute help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.1.0/lx-model-route-pair-0.1.0.tgz) |
| 16 | <img src="docs/icons/lx-cron-rehearsal.png" width="24" height="24" alt=""> [定时规则时区预演 · Schedule preview](docs/lx-cron-rehearsal.md) | `/lxcron help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.1.0/lx-cron-rehearsal-0.1.0.tgz) |
| 17 | <img src="docs/icons/lx-session-seams.png" width="24" height="24" alt=""> [会话日志连续性检查 · Session log check](docs/lx-session-seams.md) | `/lxlog help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.1.0/lx-session-seams-0.1.0.tgz) |
| 18 | <img src="docs/icons/lx-mcp-name-audit.png" width="24" height="24" alt=""> [MCP 工具重名检查 · MCP name check](docs/lx-mcp-name-audit.md) | `/lxmcp help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.1.0/lx-mcp-name-audit-0.1.0.tgz) |
| 19 | <img src="docs/icons/lx-context-allotment.png" width="24" height="24" alt=""> [上下文占用拆解 · Context breakdown](docs/lx-context-allotment.md) | `/lxcontext help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.1.0/lx-context-allotment-0.1.0.tgz) |
| 20 | <img src="docs/icons/lx-slide-concordance.png" width="24" height="24" alt=""> [幻灯片版式差异核查 · Slide layout comparison](docs/lx-slide-concordance.md) | `/lxslides help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.1.0/lx-slide-concordance-0.1.0.tgz) |

## Usage notes · 使用边界

- Install individual `.tgz` files. The HTML attachment is a searchable guide. The source ZIP is for inspection and development. Each installed plugin is standalone.
- Use trusted local projects and synthetic examples. File tools use the Host permission pipeline. A model can request installed file tools if the Host permits. Reports and file content may become part of session history or model input. Review the per-plugin guide before using sensitive material.
- To remove a plugin, disable it on the Plugins page, uninstall it and restart if prompted. Clear saved plugin baselines first if you do not want them retained. Local preferences and previous session history may remain. There is no earlier public release to roll back to.
- 安装文件是单款 `.tgz`。HTML 是离线说明，源码 ZIP 供检查和开发。各款均可单独安装。
- 仅在可信本地项目使用。文件工具遵循宿主权限，允许时也可由助手调用。内容和结果可能进入会话历史或模型输入。请避开敏感文件和凭据。
- 卸载前可先清除已保存的版本基线。在插件页停用、卸载并按提示重启。历史会话和本地偏好可能保留。这是首个公开版本，没有历史版本可供回退。

## Development · 开发验证

Use Node.js 24 and pnpm 11.28.5 in the source root. The Host provides runtime modules. Run the following commands to prepare the bundles, execute the tests and build the gallery.

在项目根目录使用 Node.js 24 和 pnpm 11.28.5。运行库由宿主提供。以下命令生成各插件、执行测试并构建图文目录。

```sh
node tooling/build.js
node --test
node tooling/catalog.js
```

For example, run `pnpm pack --pack-destination ../../dist` inside `packages/lx-byte-selvedge` to build that single archive. [Validation details](docs/testing.md) describe the integration tests and remaining limits.

要打包单款插件，例如进入 `packages/lx-byte-selvedge` 后执行 `pnpm pack --pack-destination ../../dist`。请先完成上面的生成与测试。

[MIT](LICENSE) · [Rights and dependencies](RIGHTS.md) · Independent community plugins. 本项目与 DeepSeek 官方无隶属关系。

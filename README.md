# LXDSHPlugins

[Round 5 · v0.6.0](https://github.com/xytlx/LXDSHPlugins/releases/tag/v0.6.0) adds five plugins (121–125) for Windows DSH Web. Tested on 0.3.0-rc.5, 0.4.0-rc.1, 0.4.0-rc.2 and 0.4.1-alpha.1. Earlier releases retain their own version requirements. See [test scope and limitations](docs/resilience.md).

[简体中文](#简体中文) · [New downloads](https://github.com/xytlx/LXDSHPlugins/releases/tag/v0.6.0) · [Offline gallery](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.6.0/LXDSHPlugins.html) · [Checksums](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/SHA256SUMS.txt) (01–100) / [101–120](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/SHA256SUMS.txt) / [121–125](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.6.0/SHA256SUMS.txt) · [Test notes](docs/testing.md) · [01–100](https://github.com/xytlx/LXDSHPlugins/releases/tag/v0.4.1)

**125 independent plugins for DeepSeek Harness Web on Windows.** Choose a task in the table, open its screenshots, then download that plugin’s `.tgz`. This collection supports **DSH 0.3.0-rc.5** and **0.4.0-rc.1**. This is a community project by xytlx.

1. Keep the archive intact in a stable folder on the computer running DSH. Verify its SHA-256 against the [release list](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/SHA256SUMS.txt) (01–100) / [101–120](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/SHA256SUMS.txt) / [121–125](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.6.0/SHA256SUMS.txt).
2. In the Plugins page, install a third-party plugin from the archive’s absolute path, enable it, and restart the profile if requested.
3. In a local project, send the command from the table. A panel will open above the composer. Choose **简体中文** or **English** there. English is the initial language.

**Upgrading?** 01–100 stay at 0.4.1. Packages 101–120 are at 0.5.0 and 121–125 at 0.6.0. Update only the ones you use. Back up the profile and your original downloads first. [Upgrade and rollback](docs/upgrade.md)

**Browse in DSH.** If you already use custom plugin indexes, the [author index guide](https://github.com/xytlx/LXDSHPlugins/blob/market/INSTALL.md) explains how to search by command, check the pinned source and install one plugin with Git. This index is maintained separately from community review. You can always use the individual archives above.

**Try the reader.** With this source folder open as the local project, send `/lxread open examples/long-line.json`, then `/lxread next`. The second segment begins with 🧭 and reaches the end of the [sample file](examples/long-line.json).

Try [15 examples for the first 60 plugins](examples/README.md) or [24 new walkthroughs](examples/third/README.md) with synthetic inputs. Each example includes a command and the expected result. You only need the corresponding plugin.

## 简体中文

已安装旧包时，请先[查看升级及回退步骤](docs/upgrade.md#简体中文)。

[按实际问题选择插件及查看常见问题](README.zh-CN.md)

**125 款插件各自安装，按需下载。** 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。点击插件名称查看中英文简介与实装截图，点击右侧 `.tgz` 获取该插件。也可以[下载离线图文目录](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.6.0/LXDSHPlugins.html)，双击打开后选择「简体中文」。

1. 下载需要的 `.tgz`，放在运行 DSH 的电脑上，保留原包。可用 PowerShell 的 `Get-FileHash` 与[校验清单](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/SHA256SUMS.txt) (01–100) / [101–120](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/SHA256SUMS.txt) / [121–125](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.6.0/SHA256SUMS.txt)核对。
2. 在插件页选择安装第三方插件，填入这个文件的绝对路径。启用后按提示重启。请保留安装文件，后续包管理操作可能需要读取它。
3. 打开本地项目，在会话中发送表中命令。面板出现在输入框上方。首次使用为英文，点击「简体中文」可立即切换。每款插件单独记住语言偏好。

**在 DSH 内搜索。** 已启用自定义插件索引时，可参照[作者索引安装说明](https://github.com/xytlx/LXDSHPlugins/blob/market/INSTALL.md#简体中文)，按命令搜索，核对固定提交和子目录后使用 Git 安装单款。此索引由作者维护，社区市场另行审核。也可以直接使用表中的单款安装包。

例如，安装第 1 款后，将本仓库作为本地项目打开，发送 `/lxread open examples/long-line.json`，再发送 `/lxread next`。第二段应从完整的 🧭 字符开始，并读到文件结尾。

[前两轮的 15 组示例](examples/README.md) · [新增的 24 组示例](examples/third/README.md) · [第四轮附件](https://github.com/xytlx/LXDSHPlugins/releases/tag/v0.5.0) · [查看实测范围](docs/testing.md#简体中文) · [许可与依赖](RIGHTS.md)

## Plugin index · 插件与截图

The [offline gallery](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.6.0/LXDSHPlugins.html) lets you filter by task. Select **Round 5** for the five additions. Screenshots use synthetic examples. Supply your own project files or use the [sample inputs](examples/third/README.md).

离线目录可按用途、名称或命令查找。勾选「第五轮」只看第 121 至 125 款。截图使用合成样例，可从[新插件示例](examples/third/README.md)开始。

### 01–20 · Original collection / 首批精选

| # | Guide and screenshots · 说明与实装图 | Command · 打开面板 | Download · 下载 |
|---|---|---|---|
| 01 | <img src="docs/icons/lx-byte-selvedge.png" width="24" height="24" alt=""> [超长文本续读 · Long text reader](docs/lx-byte-selvedge.md) | `/lxread help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-byte-selvedge-0.4.1.tgz) |
| 02 | <img src="docs/icons/lx-link-caliper.png" width="24" height="24" alt=""> [交付链接体检 · Delivery link check](docs/lx-link-caliper.md) | `/lxlinks help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-link-caliper-0.4.1.tgz) |
| 03 | <img src="docs/icons/lx-bundle-ruler.png" width="24" height="24" alt=""> [插件升级前后核对 · Plugin change report](docs/lx-bundle-ruler.md) | `/lxbundles help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-bundle-ruler-0.4.1.tgz) |
| 04 | <img src="docs/icons/lx-root-clearance.png" width="24" height="24" alt=""> [安装目录重叠预警 · Install folder check](docs/lx-root-clearance.md) | `/lxroots help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-root-clearance-0.4.1.tgz) |
| 05 | <img src="docs/icons/lx-skill-packing-list.png" width="24" height="24" alt=""> [技能包完整性检查 · Skill package check](docs/lx-skill-packing-list.md) | `/lxskill help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-skill-packing-list-0.4.1.tgz) |
| 06 | <img src="docs/icons/lx-image-request-size.png" width="24" height="24" alt=""> [图片请求体积预算 · Image request budget](docs/lx-image-request-size.md) | `/lximages help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-image-request-size-0.4.1.tgz) |
| 07 | <img src="docs/icons/lx-table-intake.png" width="24" height="24" alt=""> [表格导入体检 · Table intake check](docs/lx-table-intake.md) | `/lxtable help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-table-intake-0.4.1.tgz) |
| 08 | <img src="docs/icons/lx-encoding-scout.png" width="24" height="24" alt=""> [文本编码与换行诊断 · Encoding and line endings](docs/lx-encoding-scout.md) | `/lxencoding help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-encoding-scout-0.4.1.tgz) |
| 09 | <img src="docs/icons/lx-export-text-check.png" width="24" height="24" alt=""> [导出文本保真核对 · Text fidelity check](docs/lx-export-text-check.md) | `/lxfidelity help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-export-text-check-0.4.1.tgz) |
| 10 | <img src="docs/icons/lx-deliverable-stamp.png" width="24" height="24" alt=""> [交付文件变化核验 · File change receipt](docs/lx-deliverable-stamp.md) | `/lxreceipt help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-deliverable-stamp-0.4.1.tgz) |
| 11 | <img src="docs/icons/lx-host-bearing.png" width="24" height="24" alt=""> [执行主机与目录核对 · Host and folder check](docs/lx-host-bearing.md) | `/lxwhere help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-host-bearing-0.4.1.tgz) |
| 12 | <img src="docs/icons/lx-tool-presence-check.png" width="24" height="24" alt=""> [当前会话工具诊断 · Session tool lookup](docs/lx-tool-presence-check.md) | `/lxwhich help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-tool-presence-check-0.4.1.tgz) |
| 13 | <img src="docs/icons/lx-job-departure.png" width="24" height="24" alt=""> [后台任务离场检查 · Background job check](docs/lx-job-departure.md) | `/lxjobs help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-job-departure-0.4.1.tgz) |
| 14 | <img src="docs/icons/lx-tool-latency-log.png" width="24" height="24" alt=""> [工具耗时与失败统计 · Tool timings](docs/lx-tool-latency-log.md) | `/lxtiming help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-tool-latency-log-0.4.1.tgz) |
| 15 | <img src="docs/icons/lx-model-route-pair.png" width="24" height="24" alt=""> [当前与默认模型核对 · Model route check](docs/lx-model-route-pair.md) | `/lxroute help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-model-route-pair-0.4.1.tgz) |
| 16 | <img src="docs/icons/lx-cron-rehearsal.png" width="24" height="24" alt=""> [定时规则时区预演 · Schedule preview](docs/lx-cron-rehearsal.md) | `/lxcron help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-cron-rehearsal-0.4.1.tgz) |
| 17 | <img src="docs/icons/lx-session-seams.png" width="24" height="24" alt=""> [会话日志连续性检查 · Session log check](docs/lx-session-seams.md) | `/lxlog help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-session-seams-0.4.1.tgz) |
| 18 | <img src="docs/icons/lx-mcp-name-audit.png" width="24" height="24" alt=""> [MCP 工具重名检查 · MCP name check](docs/lx-mcp-name-audit.md) | `/lxmcp help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-mcp-name-audit-0.4.1.tgz) |
| 19 | <img src="docs/icons/lx-context-allotment.png" width="24" height="24" alt=""> [上下文占用拆解 · Context breakdown](docs/lx-context-allotment.md) | `/lxcontext help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-context-allotment-0.4.1.tgz) |
| 20 | <img src="docs/icons/lx-slide-concordance.png" width="24" height="24" alt=""> [幻灯片版式差异核查 · Slide layout comparison](docs/lx-slide-concordance.md) | `/lxslides help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-slide-concordance-0.4.1.tgz) |

### 21–28 · Resuming sessions & teamwork / 中断恢复与团队核对

| # | Guide and screenshots · 说明与实装图 | Command · 打开面板 | Download · 下载 |
|---|---|---|---|
| 21 | <img src="docs/icons/lx-turn-mooring.png" width="24" height="24" alt=""> [中断回合定位 · Interrupted turns](docs/lx-turn-mooring.md) | `/lxturns help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-turn-mooring-0.4.1.tgz) |
| 22 | <img src="docs/icons/lx-todo-reprise.png" width="24" height="24" alt=""> [待办断点比对 · Unfinished task changes](docs/lx-todo-reprise.md) | `/lxtodos help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-todo-reprise-0.4.1.tgz) |
| 23 | <img src="docs/icons/lx-clause-buoy.png" width="24" height="24" alt=""> [压缩约束保真 · Constraint retention](docs/lx-clause-buoy.md) | `/lxclauses help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-clause-buoy-0.4.1.tgz) |
| 24 | <img src="docs/icons/lx-quote-bearing.png" width="24" height="24" alt=""> [原话回查定位 · Quotation locator](docs/lx-quote-bearing.md) | `/lxquote help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-quote-bearing-0.4.1.tgz) |
| 25 | <img src="docs/icons/lx-delivery-trail.png" width="24" height="24" alt=""> [交付文件回溯 · Presented file history](docs/lx-delivery-trail.md) | `/lxsent help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-delivery-trail-0.4.1.tgz) |
| 26 | <img src="docs/icons/lx-approval-span.png" width="24" height="24" alt=""> [审批等待拆解 · Approval wait time](docs/lx-approval-span.md) | `/lxwaits help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-approval-span-0.4.1.tgz) |
| 27 | <img src="docs/icons/lx-team-relay-ledger.png" width="24" height="24" alt=""> [团队消息送达核对 · Team delivery receipts](docs/lx-team-relay-ledger.md) | `/lxrelay help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-team-relay-ledger-0.4.1.tgz) |
| 28 | <img src="docs/icons/lx-team-block-map.png" width="24" height="24" alt=""> [任务依赖排查 · Team task dependencies](docs/lx-team-block-map.md) | `/lxblocks help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-team-block-map-0.4.1.tgz) |

### 29–36 · Token usage & request diagnostics / 用量、重试与压缩

| # | Guide and screenshots · 说明与实装图 | Command · 打开面板 | Download · 下载 |
|---|---|---|---|
| 29 | <img src="docs/icons/lx-retry-intervals.png" width="24" height="24" alt=""> [模型重试时间账 · Model retry intervals](docs/lx-retry-intervals.md) | `/lxretries help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-retry-intervals-0.4.1.tgz) |
| 30 | <img src="docs/icons/lx-compact-yield.png" width="24" height="24" alt=""> [上下文压缩复盘 · Compaction results](docs/lx-compact-yield.md) | `/lxcompacts help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-compact-yield-0.4.1.tgz) |
| 31 | <img src="docs/icons/lx-usage-sources.png" width="24" height="24" alt=""> [用量来源对账 · Usage by source](docs/lx-usage-sources.md) | `/lxusageparts help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-usage-sources-0.4.1.tgz) |
| 32 | <img src="docs/icons/lx-output-margin.png" width="24" height="24" alt=""> [回复长度余量 · Output headroom](docs/lx-output-margin.md) | `/lxroom help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-output-margin-0.4.1.tgz) |
| 33 | <img src="docs/icons/lx-item-pressure.png" width="24" height="24" alt=""> [请求条目预算 · Request item budget](docs/lx-item-pressure.md) | `/lxitems help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-item-pressure-0.4.1.tgz) |
| 34 | <img src="docs/icons/lx-cache-turnpoints.png" width="24" height="24" alt=""> [缓存命中突降定位 · Cache hit drops](docs/lx-cache-turnpoints.md) | `/lxcacheturn help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-cache-turnpoints-0.4.1.tgz) |
| 35 | <img src="docs/icons/lx-image-eviction.png" width="24" height="24" alt=""> [历史图片卸载定位 · Offloaded image locator](docs/lx-image-eviction.md) | `/lxoffload help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-image-eviction-0.4.1.tgz) |
| 36 | <img src="docs/icons/lx-call-refrain.png" width="24" height="24" alt=""> [重复工具序列定位 · Repeated tool sequences](docs/lx-call-refrain.md) | `/lxcycles help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-call-refrain-0.4.1.tgz) |

### 37–44 · Skills, plugins & workspaces / 技能、插件与工作区

| # | Guide and screenshots · 说明与实装图 | Command · 打开面板 | Download · 下载 |
|---|---|---|---|
| 37 | <img src="docs/icons/lx-slash-prompt-lens.png" width="24" height="24" alt=""> [技能误触预览 · Accidental skill triggers](docs/lx-slash-prompt-lens.md) | `/lxtriggers help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-slash-prompt-lens-0.4.1.tgz) |
| 38 | <img src="docs/icons/lx-skill-cue-shelf.png" width="24" height="24" alt=""> [按用途找技能 · Skill finder by task](docs/lx-skill-cue-shelf.md) | `/lxfindskill help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-skill-cue-shelf-0.4.1.tgz) |
| 39 | <img src="docs/icons/lx-tool-spelling.png" width="24" height="24" alt=""> [工具名纠错建议 · Tool spelling suggestions](docs/lx-tool-spelling.md) | `/lxspell help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-tool-spelling-0.4.1.tgz) |
| 40 | <img src="docs/icons/lx-bundle-envelope.png" width="24" height="24" alt=""> [插件归档预检 · Plugin archive inspection](docs/lx-bundle-envelope.md) | `/lxarchive help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-bundle-envelope-0.4.1.tgz) |
| 41 | <img src="docs/icons/lx-exemption-shelf.png" width="24" height="24" alt=""> [插件版本豁免清点 · Version exemption inventory](docs/lx-exemption-shelf.md) | `/lxexemptions help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-exemption-shelf-0.4.1.tgz) |
| 42 | <img src="docs/icons/lx-profile-roster.png" width="24" height="24" alt=""> [配置启用清单核对 · Profile selection audit](docs/lx-profile-roster.md) | `/lxprofile help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-profile-roster-0.4.1.tgz) |
| 43 | <img src="docs/icons/lx-schedule-gaps.png" width="24" height="24" alt=""> [定时投递缺口核对 · Scheduled delivery gaps](docs/lx-schedule-gaps.md) | `/lxgaps help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-schedule-gaps-0.4.1.tgz) |
| 44 | <img src="docs/icons/lx-root-nest-lens.png" width="24" height="24" alt=""> [多根工作区导入预览 · Workspace folder preview](docs/lx-root-nest-lens.md) | `/lxfolders help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-root-nest-lens-0.4.1.tgz) |

### 45–52 · Git review & localization / Git 协作与双语交付

| # | Guide and screenshots · 说明与实装图 | Command · 打开面板 | Download · 下载 |
|---|---|---|---|
| 45 | <img src="docs/icons/lx-hunk-landings.png" width="24" height="24" alt=""> [补丁落点核对 · Patch position check](docs/lx-hunk-landings.md) | `/lxhunks help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-hunk-landings-0.4.1.tgz) |
| 46 | <img src="docs/icons/lx-stage-edges.png" width="24" height="24" alt=""> [提交遗漏核对 · Staging boundary review](docs/lx-stage-edges.md) | `/lxstage help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-stage-edges-0.4.1.tgz) |
| 47 | <img src="docs/icons/lx-conflict-seams.png" width="24" height="24" alt=""> [合并冲突分段 · Merge conflict map](docs/lx-conflict-seams.md) | `/lxconflicts help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-conflict-seams-0.4.1.tgz) |
| 48 | <img src="docs/icons/lx-snapshot-weight.png" width="24" height="24" alt=""> [未跟踪文件体积排行 · Untracked file sizes](docs/lx-snapshot-weight.md) | `/lxweights help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-snapshot-weight-0.4.1.tgz) |
| 49 | <img src="docs/icons/lx-line-treaty.png" width="24" height="24" alt=""> [换行规则冲突核对 · Line-ending policy conflicts](docs/lx-line-treaty.md) | `/lxeolrules help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-line-treaty-0.4.1.tgz) |
| 50 | <img src="docs/icons/lx-worktree-bearing.png" width="24" height="24" alt=""> [工作树归属核对 · Worktree ownership](docs/lx-worktree-bearing.md) | `/lxworktrees help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-worktree-bearing-0.4.1.tgz) |
| 51 | <img src="docs/icons/lx-patch-recross.png" width="24" height="24" alt=""> [两版补丁复核 · Patch revision review](docs/lx-patch-recross.md) | `/lxpatchsets help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-patch-recross-0.4.1.tgz) |
| 52 | <img src="docs/icons/lx-locale-stitch.png" width="24" height="24" alt=""> [双语资源缺项核对 · Translation key parity](docs/lx-locale-stitch.md) | `/lxlocales help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-locale-stitch-0.4.1.tgz) |

### 53–60 · Office, Markdown & copying / 办公文件、Markdown 与复制

| # | Guide and screenshots · 说明与实装图 | Command · 打开面板 | Download · 下载 |
|---|---|---|---|
| 53 | <img src="docs/icons/lx-page-gutter-lens.png" width="24" height="24" alt=""> [Word 页面尺寸体检 · Word page geometry](docs/lx-page-gutter-lens.md) | `/lxpagesize help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-page-gutter-lens-0.4.1.tgz) |
| 54 | <img src="docs/icons/lx-sheet-epoch-lens.png" width="24" height="24" alt=""> [表格日期基准核验 · Spreadsheet date system](docs/lx-sheet-epoch-lens.md) | `/lxdates help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-sheet-epoch-lens-0.4.1.tgz) |
| 55 | <img src="docs/icons/lx-cell-cache-lens.png" width="24" height="24" alt=""> [表格公式缓存核查 · Spreadsheet formula results](docs/lx-cell-cache-lens.md) | `/lxformulas help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-cell-cache-lens-0.4.1.tgz) |
| 56 | <img src="docs/icons/lx-deck-disclosure.png" width="24" height="24" alt=""> [幻灯片隐藏内容清点 · Hidden slide content](docs/lx-deck-disclosure.md) | `/lxhidden help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-deck-disclosure-0.4.1.tgz) |
| 57 | <img src="docs/icons/lx-office-tethers.png" width="24" height="24" alt=""> [办公文件外链与缺件 · Office link dependencies](docs/lx-office-tethers.md) | `/lxooxml help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-office-tethers-0.4.1.tgz) |
| 58 | <img src="docs/icons/lx-math-span-audit.png" width="24" height="24" alt=""> [Markdown 公式边界 · Math delimiter review](docs/lx-math-span-audit.md) | `/lxmath help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-math-span-audit-0.4.1.tgz) |
| 59 | <img src="docs/icons/lx-image-aliases.png" width="24" height="24" alt=""> [引用式图片迁移 · Reference image migration](docs/lx-image-aliases.md) | `/lxrefs help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-image-aliases-0.4.1.tgz) |
| 60 | <img src="docs/icons/lx-copy-frontier.png" width="24" height="24" alt=""> [长文件复制断点定位 · Copied text boundary](docs/lx-copy-frontier.md) | `/lxcopied help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-copy-frontier-0.4.1.tgz) |

### 61–67 · Tools and data / 工具与能力

| # | Guide and screenshots · 说明与实装图 | Command · 打开面板 | Download · 下载 |
|---|---|---|---|
| 61 | <img src="docs/icons/lx-schema-type-check.png" width="24" height="24" alt=""> [工具参数类型预检 · Tool schema compatibility](docs/lx-schema-type-check.md) | `/lxschema help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-schema-type-check-0.4.1.tgz) |
| 62 | <img src="docs/icons/lx-result-cutoffs.png" width="24" height="24" alt=""> [工具输出截断追踪 · Truncated tool results](docs/lx-result-cutoffs.md) | `/lxcutoffs help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-result-cutoffs-0.4.1.tgz) |
| 63 | <img src="docs/icons/lx-call-pair-audit.png" width="24" height="24" alt=""> [工具调用配对诊断 · Tool call pairing](docs/lx-call-pair-audit.md) | `/lxcallpairs help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-call-pair-audit-0.4.1.tgz) |
| 64 | <img src="docs/icons/lx-json-field-shifts.png" width="24" height="24" alt=""> [接口字段变化对照 · Response shape changes](docs/lx-json-field-shifts.md) | `/lxfields help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-json-field-shifts-0.4.1.tgz) |
| 65 | <img src="docs/icons/lx-join-row-budget.png" width="24" height="24" alt=""> [双表关联行数预演 · Join size preview](docs/lx-join-row-budget.md) | `/lxjoin help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-join-row-budget-0.4.1.tgz) |
| 66 | <img src="docs/icons/lx-flat-path-clashes.png" width="24" height="24" alt=""> [文件汇总重名预演 · Flattened name conflicts](docs/lx-flat-path-clashes.md) | `/lxflatten help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-flat-path-clashes-0.4.1.tgz) |
| 67 | <img src="docs/icons/lx-record-batch-cuts.png" width="24" height="24" alt=""> [JSONL 按字节分批 · JSONL batch boundaries](docs/lx-record-batch-cuts.md) | `/lxbatches help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-record-batch-cuts-0.4.1.tgz) |

### 68–75 · Documents and rendering / 文档与渲染

| # | Guide and screenshots · 说明与实装图 | Command · 打开面板 | Download · 下载 |
|---|---|---|---|
| 68 | <img src="docs/icons/lx-markdown-paste-grid.png" width="24" height="24" alt=""> [表格粘贴保真转换 · Markdown table to TSV](docs/lx-markdown-paste-grid.md) | `/lxpaste help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-markdown-paste-grid-0.4.1.tgz) |
| 69 | <img src="docs/icons/lx-footnote-sequence-map.png" width="24" height="24" alt=""> [脚注引用重排 · Footnote renumbering](docs/lx-footnote-sequence-map.md) | `/lxfootnotes help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-footnote-sequence-map-0.4.1.tgz) |
| 70 | <img src="docs/icons/lx-heading-link-map.png" width="24" height="24" alt=""> [文档目录与锚点修正 · Heading link repair](docs/lx-heading-link-map.md) | `/lxoutline help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-heading-link-map-0.4.1.tgz) |
| 71 | <img src="docs/icons/lx-markup-loss-check.png" width="24" height="24" alt=""> [行内标记误渲染定位 · Inline markup hazards](docs/lx-markup-loss-check.md) | `/lxmarkup help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-markup-loss-check-0.4.1.tgz) |
| 72 | <img src="docs/icons/lx-revision-residue.png" width="24" height="24" alt=""> [Word 批注修订清点 · Word review leftovers](docs/lx-revision-residue.md) | `/lxrevisions help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-revision-residue-0.4.1.tgz) |
| 73 | <img src="docs/icons/lx-cell-line-view.png" width="24" height="24" alt=""> [Excel 多行单元格展开 · Multiline spreadsheet cells](docs/lx-cell-line-view.md) | `/lxcelllines help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-cell-line-view-0.4.1.tgz) |
| 74 | <img src="docs/icons/lx-slide-edge-audit.png" width="24" height="24" alt=""> [幻灯片越界检查 · Slide boundary checks](docs/lx-slide-edge-audit.md) | `/lxedges help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-slide-edge-audit-0.4.1.tgz) |
| 75 | <img src="docs/icons/lx-bookmark-field-check.png" width="24" height="24" alt=""> [Word 交叉引用核查 · Word cross-references](docs/lx-bookmark-field-check.md) | `/lxbookmarks help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-bookmark-field-check-0.4.1.tgz) |

### 76–81 · Skill packs / 技能包

| # | Guide and screenshots · 说明与实装图 | Command · 打开面板 | Download · 下载 |
|---|---|---|---|
| 76 | <img src="docs/icons/lx-skill-transfer-audit.png" width="24" height="24" alt=""> [技能迁移复核包 · Skill migration review](docs/lx-skill-transfer-audit.md) | `/lxskillmove help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-skill-transfer-audit-0.4.1.tgz) |
| 77 | <img src="docs/icons/lx-skill-catalog-weight.png" width="24" height="24" alt=""> [技能目录负担分析包 · Skill catalog sizing](docs/lx-skill-catalog-weight.md) | `/lxskillsize help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-skill-catalog-weight-0.4.1.tgz) |
| 78 | <img src="docs/icons/lx-repro-case-kit.png" width="24" height="24" alt=""> [问题复现材料包 · Reproduction brief kit](docs/lx-repro-case-kit.md) | `/lxrepro help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-repro-case-kit-0.4.1.tgz) |
| 79 | <img src="docs/icons/lx-acceptance-links.png" width="24" height="24" alt=""> [验收用例追溯包 · Acceptance traceability](docs/lx-acceptance-links.md) | `/lxaccept help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-acceptance-links-0.4.1.tgz) |
| 80 | <img src="docs/icons/lx-quote-evidence-kit.png" width="24" height="24" alt=""> [引文逐字核对包 · Quotation evidence kit](docs/lx-quote-evidence-kit.md) | `/lxcitations help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-quote-evidence-kit-0.4.1.tgz) |
| 81 | <img src="docs/icons/lx-column-dictionary-kit.png" width="24" height="24" alt=""> [数据字典编制包 · Column dictionary kit](docs/lx-column-dictionary-kit.md) | `/lxcolumns help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-column-dictionary-kit-0.4.1.tgz) |

### 82–87 · Workflows and automation / 工作流与自动化

| # | Guide and screenshots · 说明与实装图 | Command · 打开面板 | Download · 下载 |
|---|---|---|---|
| 82 | <img src="docs/icons/lx-start-window-clashes.png" width="24" height="24" alt=""> [任务启动冲突预警 · Schedule overlaps](docs/lx-start-window-clashes.md) | `/lxoverlaps help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-start-window-clashes-0.4.1.tgz) |
| 83 | <img src="docs/icons/lx-schedule-model-trace.png" width="24" height="24" alt=""> [定时任务模型核对 · Scheduled model trace](docs/lx-schedule-model-trace.md) | `/lxscheduledmodel help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-schedule-model-trace-0.4.1.tgz) |
| 84 | <img src="docs/icons/lx-reminder-outcome-trace.png" width="24" height="24" alt=""> [定时投递后续核对 · Reminder follow-through](docs/lx-reminder-outcome-trace.md) | `/lxfollowup help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-reminder-outcome-trace-0.4.1.tgz) |
| 85 | <img src="docs/icons/lx-run-input-gates.png" width="24" height="24" alt=""> [运行前置条件清单 · Run prerequisite checks](docs/lx-run-input-gates.md) | `/lxprecheck help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-run-input-gates-0.4.1.tgz) |
| 86 | <img src="docs/icons/lx-shared-time-window.png" width="24" height="24" alt=""> [跨时区协作窗口 · Shared working hours](docs/lx-shared-time-window.md) | `/lxwindows help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-shared-time-window-0.4.1.tgz) |
| 87 | <img src="docs/icons/lx-batch-slot-plan.png" width="24" height="24" alt=""> [并行批次排程 · Parallel batch planner](docs/lx-batch-slot-plan.md) | `/lxslots help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-batch-slot-plan-0.4.1.tgz) |

### 88–93 · Git and code review / Git 与代码评审

| # | Guide and screenshots · 说明与实装图 | Command · 打开面板 | Download · 下载 |
|---|---|---|---|
| 88 | <img src="docs/icons/lx-review-line-map.png" width="24" height="24" alt=""> [评审行号迁移 · Review line mapping](docs/lx-review-line-map.md) | `/lxlinemap help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-review-line-map-0.4.1.tgz) |
| 89 | <img src="docs/icons/lx-patch-mode-audit.png" width="24" height="24" alt=""> [补丁非正文变更核查 · Non-text patch changes](docs/lx-patch-mode-audit.md) | `/lxmodes help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-patch-mode-audit-0.4.1.tgz) |
| 90 | <img src="docs/icons/lx-dependency-delta-check.png" width="24" height="24" alt=""> [依赖与脚本变更审阅 · Manifest review](docs/lx-dependency-delta-check.md) | `/lxmanifest help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-dependency-delta-check-0.4.1.tgz) |
| 91 | <img src="docs/icons/lx-branch-edit-overlap.png" width="24" height="24" alt=""> [分支改动交集 · Branch edit overlap](docs/lx-branch-edit-overlap.md) | `/lxintersect help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-branch-edit-overlap-0.4.1.tgz) |
| 92 | <img src="docs/icons/lx-review-coverage-map.png" width="24" height="24" alt=""> [评审责任覆盖核对 · Review ownership map](docs/lx-review-coverage-map.md) | `/lxowners help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-review-coverage-map-0.4.1.tgz) |
| 93 | <img src="docs/icons/lx-branch-retention.png" width="24" height="24" alt=""> [分支清理前核对 · Branch retention review](docs/lx-branch-retention.md) | `/lxbranches help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-branch-retention-0.4.1.tgz) |

### 94–100 · Dashboards / 仪表盘

| # | Guide and screenshots · 说明与实装图 | Command · 打开面板 | Download · 下载 |
|---|---|---|---|
| 94 | <img src="docs/icons/lx-decode-rate-trend.png" width="24" height="24" alt=""> [生成速度趋势看板 · Generation speed trend](docs/lx-decode-rate-trend.md) | `/lxrates help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-decode-rate-trend-0.4.1.tgz) |
| 95 | <img src="docs/icons/lx-reply-wait-chart.png" width="24" height="24" alt=""> [首字等待分布看板 · First response latency](docs/lx-reply-wait-chart.md) | `/lxlatency help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-reply-wait-chart-0.4.1.tgz) |
| 96 | <img src="docs/icons/lx-reasoning-share.png" width="24" height="24" alt=""> [思考用量占比看板 · Reasoning token share](docs/lx-reasoning-share.md) | `/lxreasoning help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-reasoning-share-0.4.1.tgz) |
| 97 | <img src="docs/icons/lx-tool-recovery-runs.png" width="24" height="24" alt=""> [工具故障恢复看板 · Tool recovery streaks](docs/lx-tool-recovery-runs.md) | `/lxrecoveries help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-tool-recovery-runs-0.4.1.tgz) |
| 98 | <img src="docs/icons/lx-schedule-status-board.png" width="24" height="24" alt=""> [自动化任务总览 · Automation inventory](docs/lx-schedule-status-board.md) | `/lxschedules help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-schedule-status-board-0.4.1.tgz) |
| 99 | <img src="docs/icons/lx-review-load-chart.png" width="24" height="24" alt=""> [代码评审工作量看板 · Review change volume](docs/lx-review-load-chart.md) | `/lxchurn help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-review-load-chart-0.4.1.tgz) |
| 100 | <img src="docs/icons/lx-suite-outcome-diff.png" width="24" height="24" alt=""> [测试回归看板 · Test run comparison](docs/lx-suite-outcome-diff.md) | `/lxtestdiff help` | [`.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-suite-outcome-diff-0.4.1.tgz) |

### 101–120 · Recovery and troubleshooting / 恢复与排障

| No. | Plugin / 插件 | Command / 命令 | Download / 下载 |
| --- | --- | --- | --- |
| 101 | <img src="docs/icons/lx-catalog-source-ledger.png" width="24" height="24" alt=""> [多源目录缺项追踪 · Catalog reconciliation](docs/lx-catalog-source-ledger.md) | `/lxcattrace help` | [.tgz](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/lx-catalog-source-ledger-0.5.0.tgz) |
| 102 | <img src="docs/icons/lx-host-version-pairing.png" width="24" height="24" alt=""> [双宿主兼容选版单 · Two-host version picker](docs/lx-host-version-pairing.md) | `/lxpickver help` | [.tgz](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/lx-host-version-pairing-0.5.0.tgz) |
| 103 | <img src="docs/icons/lx-preset-three-way.png" width="24" height="24" alt=""> [预设三方迁移 · Three-way preset merge](docs/lx-preset-three-way.md) | `/lxweave help` | [.tgz](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/lx-preset-three-way-0.5.0.tgz) |
| 104 | <img src="docs/icons/lx-restore-trial.png" width="24" height="24" alt=""> [升级前备份还原演练 · Backup restore trial](docs/lx-restore-trial.md) | `/lxrestoretest help` | [.tgz](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/lx-restore-trial-0.5.0.tgz) |
| 105 | <img src="docs/icons/lx-mcp-boot-ledger.png" width="24" height="24" alt=""> [MCP 冷启动与常驻开销定位 · MCP startup ledger](docs/lx-mcp-boot-ledger.md) | `/lxmcpcost help` | [.tgz](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/lx-mcp-boot-ledger-0.5.0.tgz) |
| 106 | <img src="docs/icons/lx-drive-path-mender.png" width="24" height="24" alt=""> [Windows 交付链接批量修复 · Windows link repair](docs/lx-drive-path-mender.md) | `/lxdrivelink help` | [.tgz](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/lx-drive-path-mender-0.5.0.tgz) |
| 107 | <img src="docs/icons/lx-quote-anchor.png" width="24" height="24" alt=""> [改稿前原文引用复位 · Quote relocation](docs/lx-quote-anchor.md) | `/lxlinecite help` | [.tgz](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/lx-quote-anchor-0.5.0.tgz) |
| 108 | <img src="docs/icons/lx-focus-crop-sheet.png" width="24" height="24" alt=""> [超限长截图重点导出 · Screenshot focus sheets](docs/lx-focus-crop-sheet.md) | `/lxshotcrop help` | [.tgz](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/lx-focus-crop-sheet-0.5.0.tgz) |
| 109 | <img src="docs/icons/lx-asset-relink.png" width="24" height="24" alt=""> [丢失附件找回与重联 · Attachment relinker](docs/lx-asset-relink.md) | `/lxrelink help` | [.tgz](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/lx-asset-relink-0.5.0.tgz) |
| 110 | <img src="docs/icons/lx-transcript-rescue.png" width="24" height="24" alt=""> [损坏会话正文抢救 · Conversation rescue](docs/lx-transcript-rescue.md) | `/lxrescue help` | [.tgz](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/lx-transcript-rescue-0.5.0.tgz) |
| 111 | <img src="docs/icons/lx-skill-roster-triage.png" width="24" height="24" alt=""> [技能清单故障隔离 · Skill roster triage](docs/lx-skill-roster-triage.md) | `/lxskilltriage help` | [.tgz](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/lx-skill-roster-triage-0.5.0.tgz) |
| 112 | <img src="docs/icons/lx-update-remainder.png" width="24" height="24" alt=""> [插件更新失败续办单 · Update follow-up](docs/lx-update-remainder.md) | `/lxupdateplan help` | [.tgz](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/lx-update-remainder-0.5.0.tgz) |
| 113 | <img src="docs/icons/lx-handoff-excerpt-pack.png" width="24" height="24" alt=""> [超限长任务离线续作包 · Offline handoff](docs/lx-handoff-excerpt-pack.md) | `/lxhandoffkit help` | [.tgz](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/lx-handoff-excerpt-pack-0.5.0.tgz) |
| 114 | <img src="docs/icons/lx-run-recovery.png" width="24" height="24" alt=""> [定时任务失败补跑单 · Missed run recovery](docs/lx-run-recovery.md) | `/lxrecoverrun help` | [.tgz](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/lx-run-recovery-0.5.0.tgz) |
| 115 | <img src="docs/icons/lx-move-reconcile.png" width="24" height="24" alt=""> [跨盘迁移防覆盖与对账 · Workspace move audit](docs/lx-move-reconcile.md) | `/lxmovecheck help` | [.tgz](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/lx-move-reconcile-0.5.0.tgz) |
| 116 | <img src="docs/icons/lx-repo-pointer-walk.png" width="24" height="24" alt=""> [多仓工作树漏检与交付顺序 · Repository pointer review](docs/lx-repo-pointer-walk.md) | `/lxrepopins help` | [.tgz](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/lx-repo-pointer-walk-0.5.0.tgz) |
| 117 | <img src="docs/icons/lx-ignored-path-trace.png" width="24" height="24" alt=""> [文件漏搜与误报删除定位 · Search omission review](docs/lx-ignored-path-trace.md) | `/lxwhyhide help` | [.tgz](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/lx-ignored-path-trace-0.5.0.tgz) |
| 118 | <img src="docs/icons/lx-change-origin-bands.png" width="24" height="24" alt=""> [并发改动分离评审 · Concurrent edit review](docs/lx-change-origin-bands.md) | `/lxwhochanged help` | [.tgz](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/lx-change-origin-bands-0.5.0.tgz) |
| 119 | <img src="docs/icons/lx-snapshot-headroom.png" width="24" height="24" alt=""> [并发快照磁盘容量预演 · Snapshot capacity](docs/lx-snapshot-headroom.md) | `/lxspaceplan help` | [.tgz](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/lx-snapshot-headroom-0.5.0.tgz) |
| 120 | <img src="docs/icons/lx-retry-spend-trail.png" width="24" height="24" alt=""> [后台重复请求止损看板 · Background retry costs](docs/lx-retry-spend-trail.md) | `/lxretrywatch help` | [.tgz](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/lx-retry-spend-trail-0.5.0.tgz) |
| 121 | <img src="docs/icons/lx-scope-quarantine.png" width="24" height="24" alt=""> [清理误删防护 · Cleanup protection](docs/lx-scope-quarantine.md) | `/lxguard help` | [.tgz](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.6.0/lx-scope-quarantine-0.6.0.tgz) |
| 122 | <img src="docs/icons/lx-session-reweave.png" width="24" height="24" alt=""> [会话副本恢复 · Session recovery](docs/lx-session-reweave.md) | `/lxreweave help` | [.tgz](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.6.0/lx-session-reweave-0.6.0.tgz) |
| 123 | <img src="docs/icons/lx-profile-sieve-lab.png" width="24" height="24" alt=""> [插件升级试验 · Upgrade trials](docs/lx-profile-sieve-lab.md) | `/lxtrial help` | [.tgz](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.6.0/lx-profile-sieve-lab-0.6.0.tgz) |
| 124 | <img src="docs/icons/lx-report-parcel-gate.png" width="24" height="24" alt=""> [定时报告交付 · Report delivery](docs/lx-report-parcel-gate.md) | `/lxcommitreport help` | [.tgz](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.6.0/lx-report-parcel-gate-0.6.0.tgz) |
| 125 | <img src="docs/icons/lx-output-span-port.png" width="24" height="24" alt=""> [跨主机长输出续读 · Remote result reader](docs/lx-output-span-port.md) | `/lxspanport help` | [.tgz](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.6.0/lx-output-span-port-0.6.0.tgz) |

The fourth round processes selected local inputs. No live monitoring or automatic writes to source files. 第四轮以主动选取的本地输入为准，诊断结果需要人工复核，不会自动写回原件。

Select one of the six new skills from DSH only if you want a model-assisted workflow. Its local command also works independently. Dashboard filters narrow the visible rows while the totals still describe the full measured range.

第 76 至 81 款各带一个可手动调用的技能。单独运行本地命令即可做检查，在 DSH 中另行调用技能才会进入模型辅助流程。仪表盘筛选只改变可见行，汇总仍以全部测量记录为准。

## Usage notes · 使用边界

- Install individual `.tgz` files. The HTML attachment is a searchable guide. The source ZIP is for inspection and development. Each installed plugin is standalone.
- Use trusted local projects and synthetic examples. File tools use the Host permission pipeline. A model can request installed file tools if the Host permits. Reports and file content may become part of session history or model input. Review the per-plugin guide before using sensitive material.
- To remove a plugin, disable it on the Plugins page, uninstall it and restart if prompted. Clear saved plugin baselines first if you do not want them retained. Local preferences and previous session history may remain. To return to the previous collection, remove any newly installed plugins numbered 101–120. Back up your old profile before upgrading DSH. Earlier Hosts may reject data migrated by newer ones.
- 安装文件是单款 `.tgz`。HTML 是离线说明，源码 ZIP 供检查和开发。各款均可单独安装。
- 仅在可信本地项目使用。文件工具遵循宿主权限，允许时也可由助手调用。内容和结果可能进入会话历史或模型输入。请避开敏感文件和凭据。
- 卸载前可先清除已保存的版本基线。在插件页停用、卸载并按提示重启。历史会话和本地偏好可能保留。回到上一合集只需移除新装的第 101 至 125 款。前 100 款沿用原包。升级 DSH 前请备份原配置。旧宿主可能无法读取新版迁移后的工作区和会话记录。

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

[Report an issue](https://github.com/xytlx/LXDSHPlugins/issues) with your DSH version, plugin name and a synthetic example. Remove sensitive details before posting.

[MIT](LICENSE) · [Rights and dependencies](RIGHTS.md) · Independent community plugins. 本项目与 DeepSeek 官方无隶属关系。

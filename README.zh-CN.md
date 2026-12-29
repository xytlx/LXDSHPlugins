# LXDSHPlugins · 中文上手指南

[第五轮 · v0.6.0](https://github.com/xytlx/LXDSHPlugins/releases/tag/v0.6.0) 新增第 121 至 125 款。适用于 Windows DSH Web 的 0.3.0-rc.5、0.4.0-rc.1、0.4.0-rc.2 和 0.4.1-alpha.1。前 120 款保留原版本要求。详见[测试范围及限制](docs/resilience.md)。

[English](README.md) · [离线图文目录](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.6.0/LXDSHPlugins.html) · [第四轮下载页](https://github.com/xytlx/LXDSHPlugins/releases/tag/v0.5.0) · [实测与局限](docs/testing.md#简体中文) · [01–100](https://github.com/xytlx/LXDSHPlugins/releases/tag/v0.4.1)

本系列有 125 款独立插件。前四轮针对 Windows 上的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1** 开发。先按实际问题试装一款。点击插件名查看面板实拍、详细参数与适用边界。

[15 个可直接复现的例子](examples/README.md)覆盖文本、表格、插件配置、Git、翻译和 Markdown。跟着示例操作时请将源码目录作为本地项目打开。

[第三轮 24 组示例](examples/third/README.md)覆盖数据处理、Markdown、技能、排程、Git 与测试。请将解压后的 `examples/third` 文件夹作为本地项目打开。

**在 DSH 内搜索。** 已启用自定义插件索引时，可参照[作者索引安装说明](https://github.com/xytlx/LXDSHPlugins/blob/market/INSTALL.md#简体中文)，按命令搜索，核对固定提交和子目录后使用 Git 安装单款。此索引由作者维护，社区市场另行审核。也可以直接使用表中的单款安装包。

## 已安装旧版

第 1 至 100 款沿用 0.4.1，第 101 至 120 款使用 0.5.0，第 121 至 125 款使用 0.6.0，按需更新已装的插件即可。关闭 DSH 后备份配置和原始安装包，再按[升级及回退](docs/upgrade.md#简体中文)操作。

## 第一次安装

1. 确认 DSH 版本。把表中所需的 `.tgz` 保存到运行 DSH 的电脑上，保留原文件及其位置。下载 [SHA256SUMS.txt](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/SHA256SUMS.txt) (01–100) / [101–120](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/SHA256SUMS.txt) / [121–125](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.6.0/SHA256SUMS.txt)，可在文件所在目录运行 `Get-FileHash .\lx-byte-selvedge-0.4.1.tgz`，将文件名换成自己的，核对对应行。
2. 在插件页选择安装第三方插件，填入本机这个压缩包的绝对路径。启用插件并按提示重启。HTML 文件双击后可查阅截图和命令，源码 ZIP 供开发者检查。
3. 在本地项目的会话中发送表里的命令。面板显示在输入框上方。首次使用显示英文，选「简体中文」即可切换。语言偏好按插件分别保存。

例如，安装首款后，用解压的本仓库作为本地项目。发送 `/lxread open examples/long-line.json`，再发送 `/lxread next`。如果第二段以完整的 🧭 开头且读到了结尾，就完成了一次无损续读。只装了插件时，也可以在自己的项目中用无敏感信息的 UTF-8 文件试读。

## 按问题选择

离线目录可按用途、名称或命令查找。勾选「第五轮」只看第 121 至 125 款。截图使用合成样例，可从[新插件示例](examples/third/README.md)开始。

### 01–20 · 首批精选

| 序号 | 说明与截图 | 适用情形 | 入口命令 | 下载 |
| --- | --- | --- | --- | --- |
| 01 | [超长文本续读](docs/lx-byte-selvedge.md) | 压缩 JSON 和日志的一整行被截断。 | `/lxread help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-byte-selvedge-0.4.1.tgz) |
| 02 | [交付链接体检](docs/lx-link-caliper.md) | 交付说明中的本地链接打不开，行号也可能越界。 | `/lxlinks help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-link-caliper-0.4.1.tgz) |
| 03 | [插件升级前后核对](docs/lx-bundle-ruler.md) | 只想更新一个插件，另一个插件被连带降级。 | `/lxbundles help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-bundle-ruler-0.4.1.tgz) |
| 04 | [安装目录重叠预警](docs/lx-root-clearance.md) | 项目放进安装目录，覆盖升级时可能被清掉。 | `/lxroots help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-root-clearance-0.4.1.tgz) |
| 05 | [技能包完整性检查](docs/lx-skill-packing-list.md) | 技能装了却找不到脚本，元数据有误也难发现。 | `/lxskill help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-skill-packing-list-0.4.1.tgz) |
| 06 | [图片请求体积预算](docs/lx-image-request-size.md) | 多张图看似很小，编码后请求体超限。 | `/lximages help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-image-request-size-0.4.1.tgz) |
| 07 | [表格导入体检](docs/lx-table-intake.md) | 表格打开后才发现分隔符、缺值和列数有问题。 | `/lxtable help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-table-intake-0.4.1.tgz) |
| 08 | [文本编码与换行诊断](docs/lx-encoding-scout.md) | 文本看起来正常，另一个工具却因 BOM 或乱码读取失败。 | `/lxencoding help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-encoding-scout-0.4.1.tgz) |
| 09 | [导出文本保真核对](docs/lx-export-text-check.md) | 文件能看，但导出后短语搜索失败。 | `/lxfidelity help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-export-text-check-0.4.1.tgz) |
| 10 | [交付文件变化核验](docs/lx-deliverable-stamp.md) | 交付前后，文件可能无意换了版本。 | `/lxreceipt help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-deliverable-stamp-0.4.1.tgz) |
| 11 | [执行主机与目录核对](docs/lx-host-bearing.md) | 右侧显示本地路径，任务却指向远程主机。 | `/lxwhere help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-host-bearing-0.4.1.tgz) |
| 12 | [当前会话工具诊断](docs/lx-tool-presence-check.md) | 装了工具，仍不清楚当前会话如何调用。 | `/lxwhich help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-tool-presence-check-0.4.1.tgz) |
| 13 | [后台任务离场检查](docs/lx-job-departure.md) | 中断会话后仍可能残留运行中的后台任务。 | `/lxjobs help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-job-departure-0.4.1.tgz) |
| 14 | [工具耗时与失败统计](docs/lx-tool-latency-log.md) | 长任务中不知道哪个工具耗时最长、反复出错。 | `/lxtiming help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-tool-latency-log-0.4.1.tgz) |
| 15 | [当前与默认模型核对](docs/lx-model-route-pair.md) | 运行中的模型与新会话默认模型不同，自动任务可能走错路由。 | `/lxroute help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-model-route-pair-0.4.1.tgz) |
| 16 | [定时规则时区预演](docs/lx-cron-rehearsal.md) | 换时区或遇夏令时后难预测任务何时触发。 | `/lxcron help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-cron-rehearsal-0.4.1.tgz) |
| 17 | [会话日志连续性检查](docs/lx-session-seams.md) | 会话日志副本缺头、断序，直接导入可能失败。 | `/lxlog help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-session-seams-0.4.1.tgz) |
| 18 | [MCP 工具重名检查](docs/lx-mcp-name-audit.md) | 不同 MCP 服务与工具组合可能形成同一公开名称。 | `/lxmcp help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-mcp-name-audit-0.4.1.tgz) |
| 19 | [上下文占用拆解](docs/lx-context-allotment.md) | 上下文快速膨胀，用户不知道该先减哪一块。 | `/lxcontext help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-context-allotment-0.4.1.tgz) |
| 20 | [幻灯片版式差异核查](docs/lx-slide-concordance.md) | 交付 PPTX 只核对文字，遗漏字号、位置或颜色变化。 | `/lxslides help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-slide-concordance-0.4.1.tgz) |

### 21–28 · 中断恢复与团队核对

| 序号 | 说明与截图 | 适用情形 | 入口命令 | 下载 |
| --- | --- | --- | --- | --- |
| 21 | [中断回合定位](docs/lx-turn-mooring.md) | 中断或重启后，分不清最后一轮是否交付了答复。 | `/lxturns help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-turn-mooring-0.4.1.tgz) |
| 22 | [待办断点比对](docs/lx-todo-reprise.md) | 上一版未完成任务在新清单里消失，或回合结束仍标进行中。 | `/lxtodos help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-todo-reprise-0.4.1.tgz) |
| 23 | [压缩约束保真](docs/lx-clause-buoy.md) | 上下文压缩后无法确认哪一条原话还在摘要里。 | `/lxclauses help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-clause-buoy-0.4.1.tgz) |
| 24 | [原话回查定位](docs/lx-quote-bearing.md) | 回看引用要在长会话中反复滚动，近似引文容易误认。 | `/lxquote help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-quote-bearing-0.4.1.tgz) |
| 25 | [交付文件回溯](docs/lx-delivery-trail.md) | 同一份成果多轮重发，记不清最后在哪一轮交付。 | `/lxsent help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-delivery-trail-0.4.1.tgz) |
| 26 | [审批等待拆解](docs/lx-approval-span.md) | 长任务卡住时无法区分等待授权和实际执行。 | `/lxwaits help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-approval-span-0.4.1.tgz) |
| 27 | [团队消息送达核对](docs/lx-team-relay-ledger.md) | 团队协作中发出进度和收件方真正收到难以区分。 | `/lxrelay help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-team-relay-ledger-0.4.1.tgz) |
| 28 | [任务依赖排查](docs/lx-team-block-map.md) | 团队任务列表很长，难判断谁可以先做、哪些依赖没有解决。 | `/lxblocks help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-team-block-map-0.4.1.tgz) |

### 29–36 · 用量、重试与压缩

| 序号 | 说明与截图 | 适用情形 | 入口命令 | 下载 |
| --- | --- | --- | --- | --- |
| 29 | [模型重试时间账](docs/lx-retry-intervals.md) | 重试时显示的等待秒数和实际恢复时间经常不同。 | `/lxretries help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-retry-intervals-0.4.1.tgz) |
| 30 | [上下文压缩复盘](docs/lx-compact-yield.md) | 同一轮反复压缩，难判断有无生成摘要及时间耗在何处。 | `/lxcompacts help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-compact-yield-0.4.1.tgz) |
| 31 | [用量来源对账](docs/lx-usage-sources.md) | 会话用量和额外摘要请求容易被混算或遗漏。 | `/lxusageparts help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-usage-sources-0.4.1.tgz) |
| 32 | [回复长度余量](docs/lx-output-margin.md) | 配置了很大的输出上限，当前上下文却几乎没有空间。 | `/lxroom help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-output-margin-0.4.1.tgz) |
| 33 | [请求条目预算](docs/lx-item-pressure.md) | 输入条目数超限时，界面上的 token 容量仍有余量。 | `/lxitems help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-item-pressure-0.4.1.tgz) |
| 34 | [缓存命中突降定位](docs/lx-cache-turnpoints.md) | 任务突然变贵，找不到缓存命中率从哪一步开始下降。 | `/lxcacheturn help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-cache-turnpoints-0.4.1.tgz) |
| 35 | [历史图片卸载定位](docs/lx-image-eviction.md) | 图片仍在历史消息里，模型却可能已经无法看到原图。 | `/lxoffload help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-image-eviction-0.4.1.tgz) |
| 36 | [重复工具序列定位](docs/lx-call-refrain.md) | 连续调用看起来忙碌，实际可能反复走相同几步。 | `/lxcycles help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-call-refrain-0.4.1.tgz) |

### 37–44 · 技能、插件与工作区

| 序号 | 说明与截图 | 适用情形 | 入口命令 | 下载 |
| --- | --- | --- | --- | --- |
| 37 | [技能误触预览](docs/lx-slash-prompt-lens.md) | 粘贴路径、引用或示例时，可能意外触发同名技能。 | `/lxtriggers help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-slash-prompt-lens-0.4.1.tgz) |
| 38 | [按用途找技能](docs/lx-skill-cue-shelf.md) | 装了很多技能，却记不起名称或不清楚谁能调用。 | `/lxfindskill help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-skill-cue-shelf-0.4.1.tgz) |
| 39 | [工具名纠错建议](docs/lx-tool-spelling.md) | 一个字符或分隔符写错就遇到 unknown tool，模型反复试错。 | `/lxspell help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-tool-spelling-0.4.1.tgz) |
| 40 | [插件归档预检](docs/lx-bundle-envelope.md) | 插件包下载后才发现缺少补丁或携带需要执行的脚本。 | `/lxarchive help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-bundle-envelope-0.4.1.tgz) |
| 41 | [插件版本豁免清点](docs/lx-exemption-shelf.md) | 宿主更新后，曾手动允许的插件和版本可能已不再使用。 | `/lxexemptions help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-exemption-shelf-0.4.1.tgz) |
| 42 | [配置启用清单核对](docs/lx-profile-roster.md) | 配置文件仍列出依赖，但真正启用的插件可能已减少。 | `/lxprofile help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-profile-roster-0.4.1.tgz) |
| 43 | [定时投递缺口核对](docs/lx-schedule-gaps.md) | 电脑断网或重启后，难知道哪些计划时间确实有投递记录。 | `/lxgaps help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-schedule-gaps-0.4.1.tgz) |
| 44 | [多根工作区导入预览](docs/lx-root-nest-lens.md) | 拿到 VS Code 多根工作区文件后，不清楚哪些目录重叠、重复或依赖变量。 | `/lxfolders help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-root-nest-lens-0.4.1.tgz) |

### 45–52 · Git 协作与双语交付

| 序号 | 说明与截图 | 适用情形 | 入口命令 | 下载 |
| --- | --- | --- | --- | --- |
| 45 | [补丁落点核对](docs/lx-hunk-landings.md) | 收到补丁时，文件已被其他任务改过，行号对不上。 | `/lxhunks help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-hunk-landings-0.4.1.tgz) |
| 46 | [提交遗漏核对](docs/lx-stage-edges.md) | 同一文件一部分已暂存、一部分没有，提交时容易漏改动。 | `/lxstage help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-stage-edges-0.4.1.tgz) |
| 47 | [合并冲突分段](docs/lx-conflict-seams.md) | 文件残留冲突标记，难找齐双方代码范围和不完整片段。 | `/lxconflicts help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-conflict-seams-0.4.1.tgz) |
| 48 | [未跟踪文件体积排行](docs/lx-snapshot-weight.md) | 大型未跟踪文件让工作区快照明显变慢，不清楚先处理哪个目录。 | `/lxweights help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-snapshot-weight-0.4.1.tgz) |
| 49 | [换行规则冲突核对](docs/lx-line-treaty.md) | 编辑器保存的换行和 Git 检出规则发生冲突，脚本在另一台电脑上失效。 | `/lxeolrules help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-line-treaty-0.4.1.tgz) |
| 50 | [工作树归属核对](docs/lx-worktree-bearing.md) | 有多个 Git 工作树时，不确定目标文件究竟属于哪个分支。 | `/lxworktrees help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-worktree-bearing-0.4.1.tgz) |
| 51 | [两版补丁复核](docs/lx-patch-recross.md) | 同一评审有多个补丁版本，难判断哪些改动需要重看。 | `/lxpatchsets help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-patch-recross-0.4.1.tgz) |
| 52 | [双语资源缺项核对](docs/lx-locale-stitch.md) | 翻译文件漏掉字段或改坏了运行时占位符，界面才出现空白。 | `/lxlocales help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-locale-stitch-0.4.1.tgz) |

### 53–60 · 办公文件、Markdown 与复制

| 序号 | 说明与截图 | 适用情形 | 入口命令 | 下载 |
| --- | --- | --- | --- | --- |
| 53 | [Word 页面尺寸体检](docs/lx-page-gutter-lens.md) | Word 预览白屏或正文宽度异常，不知道是文档还是渲染问题。 | `/lxpagesize help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-page-gutter-lens-0.4.1.tgz) |
| 54 | [表格日期基准核验](docs/lx-sheet-epoch-lens.md) | 同一 Excel 文件在两个预览器里的日期相差四年。 | `/lxdates help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-sheet-epoch-lens-0.4.1.tgz) |
| 55 | [表格公式缓存核查](docs/lx-cell-cache-lens.md) | 文件里公式存在，但下游预览只得到空白、旧结果或错误。 | `/lxformulas help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-cell-cache-lens-0.4.1.tgz) |
| 56 | [幻灯片隐藏内容清点](docs/lx-deck-disclosure.md) | 分享演示文稿前，预览页看不到隐藏幻灯片、讲者笔记和批注。 | `/lxhidden help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-deck-disclosure-0.4.1.tgz) |
| 57 | [办公文件外链与缺件](docs/lx-office-tethers.md) | 换电脑打开办公文档时，链接到本机的图片和媒体可能消失。 | `/lxooxml help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-office-tethers-0.4.1.tgz) |
| 58 | [Markdown 公式边界](docs/lx-math-span-audit.md) | 价格被当成公式，多行公式的结束符吞掉余下正文。 | `/lxmath help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-math-span-audit-0.4.1.tgz) |
| 59 | [引用式图片迁移](docs/lx-image-aliases.md) | 同一张图片用引用式写法在会话里只显示替代文字。 | `/lxrefs help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-image-aliases-0.4.1.tgz) |
| 60 | [长文件复制断点定位](docs/lx-copy-frontier.md) | 从侧栏复制长文后，内容可能在中间悄悄截断。 | `/lxcopied help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-copy-frontier-0.4.1.tgz) |

### 61–67 · 工具与能力

| 序号 | 说明与截图 | 适用情形 | 入口命令 | 下载 |
| --- | --- | --- | --- | --- |
| 61 | [工具参数类型预检](docs/lx-schema-type-check.md) | 参数规范中某些关键字可能让模型看不到字段名。 | `/lxschema help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-schema-type-check-0.4.1.tgz) |
| 62 | [工具输出截断追踪](docs/lx-result-cutoffs.md) | 看到缩水的内容后，很难判断下一步该翻页还是重读。 | `/lxcutoffs help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-result-cutoffs-0.4.1.tgz) |
| 63 | [工具调用配对诊断](docs/lx-call-pair-audit.md) | 空标识或缺回执会干扰排查，只有失败总数不足以定位。 | `/lxcallpairs help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-call-pair-audit-0.4.1.tgz) |
| 64 | [接口字段变化对照](docs/lx-json-field-shifts.md) | 两次接口返回内容全变，很难从普通文本差异看出字段契约变化。 | `/lxfields help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-json-field-shifts-0.4.1.tgz) |
| 65 | [双表关联行数预演](docs/lx-join-row-budget.md) | 批量关联会因重复键成倍膨胀，先算结果规模能节约内存。 | `/lxjoin help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-join-row-budget-0.4.1.tgz) |
| 66 | [文件汇总重名预演](docs/lx-flat-path-clashes.md) | 不同文件夹的文件汇入一处时可能互相覆盖。 | `/lxflatten help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-flat-path-clashes-0.4.1.tgz) |
| 67 | [JSONL 按字节分批](docs/lx-record-batch-cuts.md) | 直接按字节拆开记录会破坏 JSON 和多字节字符。 | `/lxbatches help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-record-batch-cuts-0.4.1.tgz) |

### 68–75 · 文档与渲染

| 序号 | 说明与截图 | 适用情形 | 入口命令 | 下载 |
| --- | --- | --- | --- | --- |
| 68 | [表格粘贴保真转换](docs/lx-markdown-paste-grid.md) | 把回答里的表格粘贴进工作簿时，列和文字可能被错误解释。 | `/lxpaste help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-markdown-paste-grid-0.4.1.tgz) |
| 69 | [脚注引用重排](docs/lx-footnote-sequence-map.md) | 挪动章节后，脚注顺序和正文编号容易错开。 | `/lxfootnotes help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-footnote-sequence-map-0.4.1.tgz) |
| 70 | [文档目录与锚点修正](docs/lx-heading-link-map.md) | 长文重排后，旧目录和内部跳转容易失效。 | `/lxoutline help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-heading-link-map-0.4.1.tgz) |
| 71 | [行内标记误渲染定位](docs/lx-markup-loss-check.md) | 文档实际渲染时，技术记号会被误作样式或标签。 | `/lxmarkup help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-markup-loss-check-0.4.1.tgz) |
| 72 | [Word 批注修订清点](docs/lx-revision-residue.md) | 交付前难辨是否还保留修订和批注。 | `/lxrevisions help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-revision-residue-0.4.1.tgz) |
| 73 | [Excel 多行单元格展开](docs/lx-cell-line-view.md) | 某些预览把表格单元格内的换行显示成空格。 | `/lxcelllines help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-cell-line-view-0.4.1.tgz) |
| 74 | [幻灯片越界检查](docs/lx-slide-edge-audit.md) | 换版式或画布尺寸后，一些对象会落在可见页面以外。 | `/lxedges help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-slide-edge-audit-0.4.1.tgz) |
| 75 | [Word 交叉引用核查](docs/lx-bookmark-field-check.md) | 编辑 Word 章节会留下找不到目标的引用域。 | `/lxbookmarks help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-bookmark-field-check-0.4.1.tgz) |

### 76–81 · 技能包

| 序号 | 说明与截图 | 适用情形 | 入口命令 | 下载 |
| --- | --- | --- | --- | --- |
| 76 | [技能迁移复核包](docs/lx-skill-transfer-audit.md) | 跨目录复制技能时，入口还在，实际调用条件与所需资源却可能改变。 | `/lxskillmove help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-skill-transfer-audit-0.4.1.tgz) |
| 77 | [技能目录负担分析包](docs/lx-skill-catalog-weight.md) | 目录很大时不清楚哪些来源和说明占了最多空间。 | `/lxskillsize help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-skill-catalog-weight-0.4.1.tgz) |
| 78 | [问题复现材料包](docs/lx-repro-case-kit.md) | 偶发问题靠一份复现文本难以判断哪些环境差异值得回查。 | `/lxrepro help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-repro-case-kit-0.4.1.tgz) |
| 79 | [验收用例追溯包](docs/lx-acceptance-links.md) | 有了用例列表也难以看出哪条需求尚未被验证。 | `/lxaccept help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-acceptance-links-0.4.1.tgz) |
| 80 | [引文逐字核对包](docs/lx-quote-evidence-kit.md) | 文献标识存在，仍不能说明引号内文字与指定段落一致。 | `/lxcitations help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-quote-evidence-kit-0.4.1.tgz) |
| 81 | [数据字典编制包](docs/lx-column-dictionary-kit.md) | 编号、日期与数值列在交接时常被错误推断，影响后续批次。 | `/lxcolumns help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-column-dictionary-kit-0.4.1.tgz) |

### 82–87 · 工作流与自动化

| 序号 | 说明与截图 | 适用情形 | 入口命令 | 下载 |
| --- | --- | --- | --- | --- |
| 82 | [任务启动冲突预警](docs/lx-start-window-clashes.md) | 多个定时任务相邻启动时，容易争用同一台机器。 | `/lxoverlaps help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-start-window-clashes-0.4.1.tgz) |
| 83 | [定时任务模型核对](docs/lx-schedule-model-trace.md) | 定时会话可能继承意外的默认模型。 | `/lxscheduledmodel help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-schedule-model-trace-0.4.1.tgz) |
| 84 | [定时投递后续核对](docs/lx-reminder-outcome-trace.md) | 提醒已经送达，但处理过程断网或中止，容易漏办。 | `/lxfollowup help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-reminder-outcome-trace-0.4.1.tgz) |
| 85 | [运行前置条件清单](docs/lx-run-input-gates.md) | 重复启动任务时，输入缺失会浪费时间和资源。 | `/lxprecheck help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-run-input-gates-0.4.1.tgz) |
| 86 | [跨时区协作窗口](docs/lx-shared-time-window.md) | 本地时间相同不保证跨地区的人能同时在线。 | `/lxwindows help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-shared-time-window-0.4.1.tgz) |
| 87 | [并行批次排程](docs/lx-batch-slot-plan.md) | 批量任务中有些可以并行，有些必须等待共享资源。 | `/lxslots help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-batch-slot-plan-0.4.1.tgz) |

### 88–93 · Git 与代码评审

| 序号 | 说明与截图 | 适用情形 | 入口命令 | 下载 |
| --- | --- | --- | --- | --- |
| 88 | [评审行号迁移](docs/lx-review-line-map.md) | 补丁更新后，旧行号对应的评审位置可能已经移动或删除。 | `/lxlinemap help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-review-line-map-0.4.1.tgz) |
| 89 | [补丁非正文变更核查](docs/lx-patch-mode-audit.md) | 只看文本内容会漏掉模式或文件类型的改变。 | `/lxmodes help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-patch-mode-audit-0.4.1.tgz) |
| 90 | [依赖与脚本变更审阅](docs/lx-dependency-delta-check.md) | 评审清单文件时，容易漏掉新增的运行时依赖或脚本改动。 | `/lxmanifest help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-dependency-delta-check-0.4.1.tgz) |
| 91 | [分支改动交集](docs/lx-branch-edit-overlap.md) | 两个分支修改同一文件时，提前知道可能相撞的位置有助于安排合并。 | `/lxintersect help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-branch-edit-overlap-0.4.1.tgz) |
| 92 | [评审责任覆盖核对](docs/lx-review-coverage-map.md) | 在离线评审中需要迅速确定哪些文件需要哪些团队确认。 | `/lxowners help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-review-coverage-map-0.4.1.tgz) |
| 93 | [分支清理前核对](docs/lx-branch-retention.md) | 分支看似不用，实际上可能还在某个工作树中或保留未推送提交。 | `/lxbranches help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-branch-retention-0.4.1.tgz) |

### 94–100 · 仪表盘

| 序号 | 说明与截图 | 适用情形 | 入口命令 | 下载 |
| --- | --- | --- | --- | --- |
| 94 | [生成速度趋势看板](docs/lx-decode-rate-trend.md) | 失败后重试或暂停会拉低平均输出速率，难以确认具体慢在哪里。 | `/lxrates help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-decode-rate-trend-0.4.1.tgz) |
| 95 | [首字等待分布看板](docs/lx-reply-wait-chart.md) | 单个首字平均时间不说明超过可接受等待时长的次数和损失。 | `/lxlatency help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-reply-wait-chart-0.4.1.tgz) |
| 96 | [思考用量占比看板](docs/lx-reasoning-share.md) | 模型不再报告思考用量时，界面容易把缺报误解成没有思考。 | `/lxreasoning help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-reasoning-share-0.4.1.tgz) |
| 97 | [工具故障恢复看板](docs/lx-tool-recovery-runs.md) | 失败总数看不出哪些工具已经恢复，哪些仍然连续出错。 | `/lxrecoveries help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-tool-recovery-runs-0.4.1.tgz) |
| 98 | [自动化任务总览](docs/lx-schedule-status-board.md) | 定时任务增多后，难以掌握任务的状态构成和投递方式。 | `/lxschedules help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-schedule-status-board-0.4.1.tgz) |
| 99 | [代码评审工作量看板](docs/lx-review-load-chart.md) | 大补丁需要先划分评审范围，按改动量安排阅读顺序。 | `/lxchurn help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-review-load-chart-0.4.1.tgz) |
| 100 | [测试回归看板](docs/lx-suite-outcome-diff.md) | 测试总数和失败数相同，也可能是旧用例恢复而新用例退化。 | `/lxtestdiff help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-suite-outcome-diff-0.4.1.tgz) |

### 101–120 · 第四轮独立插件

| 编号 | 工具 | 任务 | 命令 | 下载 |
| --- | --- | --- | --- | --- |
| 101 | [多源目录缺项追踪](docs/lx-catalog-source-ledger.md) | 按插件子目录核对两份市场快照，区分缺项、旧链接与重复记录。 | `/lxcattrace help` | [.tgz](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/lx-catalog-source-ledger-0.5.0.tgz) |
| 102 | [双宿主兼容选版单](docs/lx-host-version-pairing.md) | 按两版宿主计算插件声明兼容交集，区分需分版安装和未知项。 | `/lxpickver help` | [.tgz](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/lx-host-version-pairing-0.5.0.tgz) |
| 103 | [预设三方迁移](docs/lx-preset-three-way.md) | 对照新旧默认值与本地设置，生成保留个人修改的预设草稿和冲突表。 | `/lxweave help` | [.tgz](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/lx-preset-three-way-0.5.0.tgz) |
| 104 | [升级前备份还原演练](docs/lx-restore-trial.md) | 把备份试还原到浏览器临时区，逐文件核对相对路径及 SHA-256。 | `/lxrestoretest help` | [.tgz](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/lx-restore-trial-0.5.0.tgz) |
| 105 | [MCP 冷启动与常驻开销定位](docs/lx-mcp-boot-ledger.md) | 按服务拆分 MCP 启动重叠区间、说明、目录和工具定义字节。 | `/lxmcpcost help` | [.tgz](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/lx-mcp-boot-ledger-0.5.0.tgz) |
| 106 | [Windows 交付链接批量修复](docs/lx-drive-path-mender.md) | 修订 Markdown 交付链接中误加的盘符前导斜杠，保留代码示例，导出逆向记录。 | `/lxdrivelink help` | [.tgz](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/lx-drive-path-mender-0.5.0.tgz) |
| 107 | [改稿前原文引用复位](docs/lx-quote-anchor.md) | 在新稿中重新定位原文区间，遇重复段落停止自动认领，导出可复制引用。 | `/lxlinecite help` | [.tgz](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/lx-quote-anchor-0.5.0.tgz) |
| 108 | [超限长截图重点导出](docs/lx-focus-crop-sheet.md) | 圈选长截图重点区域，添加实色遮挡，按实际编码体积分批导出。 | `/lxshotcrop help` | [.tgz](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/lx-focus-crop-sheet-0.5.0.tgz) |
| 109 | [丢失附件找回与重联](docs/lx-asset-relink.md) | 用内容摘要在备份中找回缺失附件，导出独立阅读目录。 | `/lxrelink help` | [.tgz](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/lx-asset-relink-0.5.0.tgz) |
| 110 | [损坏会话正文抢救](docs/lx-transcript-rescue.md) | 从损坏的 JSONL 副本分段抢救用户与助手正文，保留原始行号和损坏位置。 | `/lxrescue help` | [.tgz](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/lx-transcript-rescue-0.5.0.tgz) |
| 111 | [技能清单故障隔离](docs/lx-skill-roster-triage.md) | 在请求前检查技能清单提供者、重复标识与截断造成的 Unicode 断裂，附手动排障技能。 | `/lxskilltriage help` | [.tgz](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/lx-skill-roster-triage-0.5.0.tgz) |
| 112 | [插件更新失败续办单](docs/lx-update-remainder.md) | 核实批量升级后的实际加载版本，整理未生效项与回退来源。 | `/lxupdateplan help` | [.tgz](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/lx-update-remainder-0.5.0.tgz) |
| 113 | [超限长任务离线续作包](docs/lx-handoff-excerpt-pack.md) | 把选定的要求、文件和待办编成可直接粘贴到新会话的限长交接包。 | `/lxhandoffkit help` | [.tgz](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/lx-handoff-excerpt-pack-0.5.0.tgz) |
| 114 | [定时任务失败补跑单](docs/lx-run-recovery.md) | 按单次触发对账，为确认未执行的失败任务生成补跑草稿，剔除已补跑项。 | `/lxrecoverrun help` | [.tgz](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/lx-run-recovery-0.5.0.tgz) |
| 115 | [跨盘迁移防覆盖与对账](docs/lx-move-reconcile.md) | 多源目录合并前后核对目标，列出碰撞、差异与安全补件清单。 | `/lxmovecheck help` | [.tgz](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/lx-move-reconcile-0.5.0.tgz) |
| 116 | [多仓工作树漏检与交付顺序](docs/lx-repo-pointer-walk.md) | 按仓库层级核对子模块指针、未初始化项与缺失嵌套仓，导出交付次序。 | `/lxrepopins help` | [.tgz](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/lx-repo-pointer-walk-0.5.0.tgz) |
| 117 | [文件漏搜与误报删除定位](docs/lx-ignored-path-trace.md) | 结合存在性、跟踪状态与忽略规则，区分真删除、被忽略和漏搜。 | `/lxwhyhide help` | [.tgz](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/lx-ignored-path-trace-0.5.0.tgz) |
| 118 | [并发改动分离评审](docs/lx-change-origin-bands.md) | 用基准、路径和差异内容复核并发会话的改动归属，单列重叠和未知项。 | `/lxwhochanged help` | [.tgz](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/lx-change-origin-bands-0.5.0.tgz) |
| 119 | [并发快照磁盘容量预演](docs/lx-snapshot-headroom.md) | 根据实测单次快照和磁盘保留量，预演并发容量缺口及分批顺序。 | `/lxspaceplan help` | [.tgz](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/lx-snapshot-headroom-0.5.0.tgz) |
| 120 | [后台重复请求止损看板](docs/lx-retry-spend-trail.md) | 按会话归并后台重复失败，标出首次异常和已记录的用量覆盖率。 | `/lxretrywatch help` | [.tgz](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/lx-retry-spend-trail-0.5.0.tgz) |
| 121 | <img src="docs/icons/lx-scope-quarantine.png" width="24" height="24" alt=""> [清理误删防护 · Cleanup protection](docs/lx-scope-quarantine.md) | `/lxguard help` | [.tgz](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.6.0/lx-scope-quarantine-0.6.0.tgz) |
| 122 | <img src="docs/icons/lx-session-reweave.png" width="24" height="24" alt=""> [会话副本恢复 · Session recovery](docs/lx-session-reweave.md) | `/lxreweave help` | [.tgz](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.6.0/lx-session-reweave-0.6.0.tgz) |
| 123 | <img src="docs/icons/lx-profile-sieve-lab.png" width="24" height="24" alt=""> [插件升级试验 · Upgrade trials](docs/lx-profile-sieve-lab.md) | `/lxtrial help` | [.tgz](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.6.0/lx-profile-sieve-lab-0.6.0.tgz) |
| 124 | <img src="docs/icons/lx-report-parcel-gate.png" width="24" height="24" alt=""> [定时报告交付 · Report delivery](docs/lx-report-parcel-gate.md) | `/lxcommitreport help` | [.tgz](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.6.0/lx-report-parcel-gate-0.6.0.tgz) |
| 125 | <img src="docs/icons/lx-output-span-port.png" width="24" height="24" alt=""> [跨主机长输出续读 · Remote result reader](docs/lx-output-span-port.md) | `/lxspanport help` | [.tgz](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.6.0/lx-output-span-port-0.6.0.tgz) |

The fourth round processes selected local inputs. No live monitoring or automatic writes to source files. 第四轮以主动选取的本地输入为准，诊断结果需要人工复核，不会自动写回原件。

第 76 至 81 款各带一个可手动调用的技能。单独运行本地命令即可做检查，在 DSH 中另行调用技能才会进入模型辅助流程。仪表盘筛选只改变可见行，汇总仍以全部测量记录为准。

## 常见问题

- **没有出现面板。** 核对版本、已启用的插件、当前 Web 配置和命令拼写。需要重启时先保存其他工作，再按宿主提示操作。
- **文件检查被拒绝。** 请用可信本地项目里的普通文件和相对路径，先检查宿主权限、文件大小及格式。不要为了重试而放宽全局权限。
- **可以处理机密文档吗？** 获准的助手可以调用部分文件工具。命令记录、内容或结果可能保留在会话中或进入模型输入。建议使用脱敏副本，避免读取账号凭据和私人资料。
- **如何移除？** 若保存过插件版本基线，可先在对应插件里清除。到插件页停用、卸载，按提示重启。既有会话和本地设置可能保留。回到上一合集只需移除新装的第 101 至 125 款。前 100 款沿用原包。升级 DSH 前请备份原配置。旧宿主可能无法读取新版迁移后的工作区和会话记录。

[反馈问题](https://github.com/xytlx/LXDSHPlugins/issues)时，请说明 DSH 版本、插件名和复现步骤。公开提交前务必去除私人信息，优先提供合成样例。

本项目由 xytlx 独立维护，与 DeepSeek 官方无隶属关系。[MIT 许可](LICENSE) · [权利与依赖](RIGHTS.md)

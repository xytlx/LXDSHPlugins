# LXDSHPlugins · 中文上手指南

[English](README.md) · [离线图文目录](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/LXDSHPlugins.html) · [整版下载页](https://github.com/xytlx/LXDSHPlugins/releases/tag/v0.3.0) · [实测与局限](docs/testing.md#简体中文)

本系列有 60 款独立插件。v0.3.0 针对 Windows 上的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1** 开发。先按实际问题试装一款。点击插件名查看面板实拍、详细参数与适用边界。

[15 个可直接复现的例子](examples/README.md)覆盖文本、表格、插件配置、Git、翻译和 Markdown。跟着示例操作时请将源码目录作为本地项目打开。

## 已安装旧版

插件版本与 DSH 版本分别编号。**插件 0.3.0** 的同一份安装包可以在 **DSH 0.3.0-rc.5** 与 **DSH 0.4.0-rc.1** 使用。原先已安装的版本仍保留原兼容范围，不会随下载页更新而改变。升级前备份原配置和旧安装包，按需更新已装的插件即可。详见[升级及回退](docs/upgrade.md#简体中文)。

## 第一次安装

1. 确认 DSH 版本。把表中所需的 `.tgz` 保存到运行 DSH 的电脑上，保留原文件及其位置。下载 [SHA256SUMS.txt](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/SHA256SUMS.txt)，可在文件所在目录运行 `Get-FileHash .\lx-byte-selvedge-0.3.0.tgz`，将文件名换成自己的，核对对应行。
2. 在插件页选择安装第三方插件，填入本机这个压缩包的绝对路径。启用插件并按提示重启。HTML 文件双击后可查阅截图和命令，源码 ZIP 供开发者检查。
3. 在本地项目的会话中发送表里的命令。面板显示在输入框上方。首次使用显示英文，选「简体中文」即可切换。语言偏好按插件分别保存。

例如，安装首款后，用解压的本仓库作为本地项目。发送 `/lxread open examples/long-line.json`，再发送 `/lxread next`。如果第二段以完整的 🧭 开头且读到了结尾，就完成了一次无损续读。只装了插件时，也可以在自己的项目中用无敏感信息的 UTF-8 文件试读。

## 按问题选择

离线目录支持按用途、名称和命令查找。勾选「第二轮」可只看第 21–60 款。截图使用合成样例，请替换为自己的文件路径。全部 60 款的双版本安装包均为 0.3.0。

### 01–20 · 首批精选

| 序号 | 说明与截图 | 适用情形 | 入口命令 | 下载 |
| --- | --- | --- | --- | --- |
| 01 | [超长文本续读](docs/lx-byte-selvedge.md) | 压缩 JSON 和日志的一整行被截断。 | `/lxread help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-byte-selvedge-0.3.0.tgz) |
| 02 | [交付链接体检](docs/lx-link-caliper.md) | 交付说明中的本地链接打不开，行号也可能越界。 | `/lxlinks help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-link-caliper-0.3.0.tgz) |
| 03 | [插件升级前后核对](docs/lx-bundle-ruler.md) | 只想更新一个插件，另一个插件被连带降级。 | `/lxbundles help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-bundle-ruler-0.3.0.tgz) |
| 04 | [安装目录重叠预警](docs/lx-root-clearance.md) | 项目放进安装目录，覆盖升级时可能被清掉。 | `/lxroots help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-root-clearance-0.3.0.tgz) |
| 05 | [技能包完整性检查](docs/lx-skill-packing-list.md) | 技能装了却找不到脚本，元数据有误也难发现。 | `/lxskill help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-skill-packing-list-0.3.0.tgz) |
| 06 | [图片请求体积预算](docs/lx-image-request-size.md) | 多张图看似很小，编码后请求体超限。 | `/lximages help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-image-request-size-0.3.0.tgz) |
| 07 | [表格导入体检](docs/lx-table-intake.md) | 表格打开后才发现分隔符、缺值和列数有问题。 | `/lxtable help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-table-intake-0.3.0.tgz) |
| 08 | [文本编码与换行诊断](docs/lx-encoding-scout.md) | 文本看起来正常，另一个工具却因 BOM 或乱码读取失败。 | `/lxencoding help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-encoding-scout-0.3.0.tgz) |
| 09 | [导出文本保真核对](docs/lx-export-text-check.md) | 文件能看，但导出后短语搜索失败。 | `/lxfidelity help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-export-text-check-0.3.0.tgz) |
| 10 | [交付文件变化核验](docs/lx-deliverable-stamp.md) | 交付前后，文件可能无意换了版本。 | `/lxreceipt help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-deliverable-stamp-0.3.0.tgz) |
| 11 | [执行主机与目录核对](docs/lx-host-bearing.md) | 右侧显示本地路径，任务却指向远程主机。 | `/lxwhere help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-host-bearing-0.3.0.tgz) |
| 12 | [当前会话工具诊断](docs/lx-tool-presence-check.md) | 装了工具，仍不清楚当前会话如何调用。 | `/lxwhich help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-tool-presence-check-0.3.0.tgz) |
| 13 | [后台任务离场检查](docs/lx-job-departure.md) | 中断会话后仍可能残留运行中的后台任务。 | `/lxjobs help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-job-departure-0.3.0.tgz) |
| 14 | [工具耗时与失败统计](docs/lx-tool-latency-log.md) | 长任务中不知道哪个工具耗时最长、反复出错。 | `/lxtiming help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-tool-latency-log-0.3.0.tgz) |
| 15 | [当前与默认模型核对](docs/lx-model-route-pair.md) | 运行中的模型与新会话默认模型不同，自动任务可能走错路由。 | `/lxroute help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-model-route-pair-0.3.0.tgz) |
| 16 | [定时规则时区预演](docs/lx-cron-rehearsal.md) | 换时区或遇夏令时后难预测任务何时触发。 | `/lxcron help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-cron-rehearsal-0.3.0.tgz) |
| 17 | [会话日志连续性检查](docs/lx-session-seams.md) | 会话日志副本缺头、断序，直接导入可能失败。 | `/lxlog help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-session-seams-0.3.0.tgz) |
| 18 | [MCP 工具重名检查](docs/lx-mcp-name-audit.md) | 不同 MCP 服务与工具组合可能形成同一公开名称。 | `/lxmcp help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-mcp-name-audit-0.3.0.tgz) |
| 19 | [上下文占用拆解](docs/lx-context-allotment.md) | 上下文快速膨胀，用户不知道该先减哪一块。 | `/lxcontext help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-context-allotment-0.3.0.tgz) |
| 20 | [幻灯片版式差异核查](docs/lx-slide-concordance.md) | 交付 PPTX 只核对文字，遗漏字号、位置或颜色变化。 | `/lxslides help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-slide-concordance-0.3.0.tgz) |

### 21–28 · 中断恢复与团队核对

| 序号 | 说明与截图 | 适用情形 | 入口命令 | 下载 |
| --- | --- | --- | --- | --- |
| 21 | [中断回合定位](docs/lx-turn-mooring.md) | 中断或重启后，分不清最后一轮是否交付了答复。 | `/lxturns help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-turn-mooring-0.3.0.tgz) |
| 22 | [待办断点比对](docs/lx-todo-reprise.md) | 上一版未完成任务在新清单里消失，或回合结束仍标进行中。 | `/lxtodos help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-todo-reprise-0.3.0.tgz) |
| 23 | [压缩约束保真](docs/lx-clause-buoy.md) | 上下文压缩后无法确认哪一条原话还在摘要里。 | `/lxclauses help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-clause-buoy-0.3.0.tgz) |
| 24 | [原话回查定位](docs/lx-quote-bearing.md) | 回看引用要在长会话中反复滚动，近似引文容易误认。 | `/lxquote help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-quote-bearing-0.3.0.tgz) |
| 25 | [交付文件回溯](docs/lx-delivery-trail.md) | 同一份成果多轮重发，记不清最后在哪一轮交付。 | `/lxsent help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-delivery-trail-0.3.0.tgz) |
| 26 | [审批等待拆解](docs/lx-approval-span.md) | 长任务卡住时无法区分等待授权和实际执行。 | `/lxwaits help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-approval-span-0.3.0.tgz) |
| 27 | [团队消息送达核对](docs/lx-team-relay-ledger.md) | 团队协作中发出进度和收件方真正收到难以区分。 | `/lxrelay help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-team-relay-ledger-0.3.0.tgz) |
| 28 | [任务依赖排查](docs/lx-team-block-map.md) | 团队任务列表很长，难判断谁可以先做、哪些依赖没有解决。 | `/lxblocks help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-team-block-map-0.3.0.tgz) |

### 29–36 · 用量、重试与压缩

| 序号 | 说明与截图 | 适用情形 | 入口命令 | 下载 |
| --- | --- | --- | --- | --- |
| 29 | [模型重试时间账](docs/lx-retry-intervals.md) | 重试时显示的等待秒数和实际恢复时间经常不同。 | `/lxretries help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-retry-intervals-0.3.0.tgz) |
| 30 | [上下文压缩复盘](docs/lx-compact-yield.md) | 同一轮反复压缩，难判断有无生成摘要及时间耗在何处。 | `/lxcompacts help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-compact-yield-0.3.0.tgz) |
| 31 | [用量来源对账](docs/lx-usage-sources.md) | 会话用量和额外摘要请求容易被混算或遗漏。 | `/lxusageparts help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-usage-sources-0.3.0.tgz) |
| 32 | [回复长度余量](docs/lx-output-margin.md) | 配置了很大的输出上限，当前上下文却几乎没有空间。 | `/lxroom help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-output-margin-0.3.0.tgz) |
| 33 | [请求条目预算](docs/lx-item-pressure.md) | 输入条目数超限时，界面上的 token 容量仍有余量。 | `/lxitems help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-item-pressure-0.3.0.tgz) |
| 34 | [缓存命中突降定位](docs/lx-cache-turnpoints.md) | 任务突然变贵，找不到缓存命中率从哪一步开始下降。 | `/lxcacheturn help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-cache-turnpoints-0.3.0.tgz) |
| 35 | [历史图片卸载定位](docs/lx-image-eviction.md) | 图片仍在历史消息里，模型却可能已经无法看到原图。 | `/lxoffload help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-image-eviction-0.3.0.tgz) |
| 36 | [重复工具序列定位](docs/lx-call-refrain.md) | 连续调用看起来忙碌，实际可能反复走相同几步。 | `/lxcycles help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-call-refrain-0.3.0.tgz) |

### 37–44 · 技能、插件与工作区

| 序号 | 说明与截图 | 适用情形 | 入口命令 | 下载 |
| --- | --- | --- | --- | --- |
| 37 | [技能误触预览](docs/lx-slash-prompt-lens.md) | 粘贴路径、引用或示例时，可能意外触发同名技能。 | `/lxtriggers help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-slash-prompt-lens-0.3.0.tgz) |
| 38 | [按用途找技能](docs/lx-skill-cue-shelf.md) | 装了很多技能，却记不起名称或不清楚谁能调用。 | `/lxfindskill help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-skill-cue-shelf-0.3.0.tgz) |
| 39 | [工具名纠错建议](docs/lx-tool-spelling.md) | 一个字符或分隔符写错就遇到 unknown tool，模型反复试错。 | `/lxspell help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-tool-spelling-0.3.0.tgz) |
| 40 | [插件归档预检](docs/lx-bundle-envelope.md) | 插件包下载后才发现缺少补丁或携带需要执行的脚本。 | `/lxarchive help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-bundle-envelope-0.3.0.tgz) |
| 41 | [插件版本豁免清点](docs/lx-exemption-shelf.md) | 宿主更新后，曾手动允许的插件和版本可能已不再使用。 | `/lxexemptions help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-exemption-shelf-0.3.0.tgz) |
| 42 | [配置启用清单核对](docs/lx-profile-roster.md) | 配置文件仍列出依赖，但真正启用的插件可能已减少。 | `/lxprofile help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-profile-roster-0.3.0.tgz) |
| 43 | [定时投递缺口核对](docs/lx-schedule-gaps.md) | 电脑断网或重启后，难知道哪些计划时间确实有投递记录。 | `/lxgaps help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-schedule-gaps-0.3.0.tgz) |
| 44 | [多根工作区导入预览](docs/lx-root-nest-lens.md) | 拿到 VS Code 多根工作区文件后，不清楚哪些目录重叠、重复或依赖变量。 | `/lxfolders help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-root-nest-lens-0.3.0.tgz) |

### 45–52 · Git 协作与双语交付

| 序号 | 说明与截图 | 适用情形 | 入口命令 | 下载 |
| --- | --- | --- | --- | --- |
| 45 | [补丁落点核对](docs/lx-hunk-landings.md) | 收到补丁时，文件已被其他任务改过，行号对不上。 | `/lxhunks help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-hunk-landings-0.3.0.tgz) |
| 46 | [提交遗漏核对](docs/lx-stage-edges.md) | 同一文件一部分已暂存、一部分没有，提交时容易漏改动。 | `/lxstage help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-stage-edges-0.3.0.tgz) |
| 47 | [合并冲突分段](docs/lx-conflict-seams.md) | 文件残留冲突标记，难找齐双方代码范围和不完整片段。 | `/lxconflicts help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-conflict-seams-0.3.0.tgz) |
| 48 | [未跟踪文件体积排行](docs/lx-snapshot-weight.md) | 大型未跟踪文件让工作区快照明显变慢，不清楚先处理哪个目录。 | `/lxweights help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-snapshot-weight-0.3.0.tgz) |
| 49 | [换行规则冲突核对](docs/lx-line-treaty.md) | 编辑器保存的换行和 Git 检出规则发生冲突，脚本在另一台电脑上失效。 | `/lxeolrules help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-line-treaty-0.3.0.tgz) |
| 50 | [工作树归属核对](docs/lx-worktree-bearing.md) | 有多个 Git 工作树时，不确定目标文件究竟属于哪个分支。 | `/lxworktrees help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-worktree-bearing-0.3.0.tgz) |
| 51 | [两版补丁复核](docs/lx-patch-recross.md) | 同一评审有多个补丁版本，难判断哪些改动需要重看。 | `/lxpatchsets help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-patch-recross-0.3.0.tgz) |
| 52 | [双语资源缺项核对](docs/lx-locale-stitch.md) | 翻译文件漏掉字段或改坏了运行时占位符，界面才出现空白。 | `/lxlocales help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-locale-stitch-0.3.0.tgz) |

### 53–60 · 办公文件、Markdown 与复制

| 序号 | 说明与截图 | 适用情形 | 入口命令 | 下载 |
| --- | --- | --- | --- | --- |
| 53 | [Word 页面尺寸体检](docs/lx-page-gutter-lens.md) | Word 预览白屏或正文宽度异常，不知道是文档还是渲染问题。 | `/lxpagesize help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-page-gutter-lens-0.3.0.tgz) |
| 54 | [表格日期基准核验](docs/lx-sheet-epoch-lens.md) | 同一 Excel 文件在两个预览器里的日期相差四年。 | `/lxdates help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-sheet-epoch-lens-0.3.0.tgz) |
| 55 | [表格公式缓存核查](docs/lx-cell-cache-lens.md) | 文件里公式存在，但下游预览只得到空白、旧结果或错误。 | `/lxformulas help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-cell-cache-lens-0.3.0.tgz) |
| 56 | [幻灯片隐藏内容清点](docs/lx-deck-disclosure.md) | 分享演示文稿前，预览页看不到隐藏幻灯片、讲者笔记和批注。 | `/lxhidden help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-deck-disclosure-0.3.0.tgz) |
| 57 | [办公文件外链与缺件](docs/lx-office-tethers.md) | 换电脑打开办公文档时，链接到本机的图片和媒体可能消失。 | `/lxooxml help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-office-tethers-0.3.0.tgz) |
| 58 | [Markdown 公式边界](docs/lx-math-span-audit.md) | 价格被当成公式，多行公式的结束符吞掉余下正文。 | `/lxmath help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-math-span-audit-0.3.0.tgz) |
| 59 | [引用式图片迁移](docs/lx-image-aliases.md) | 同一张图片用引用式写法在会话里只显示替代文字。 | `/lxrefs help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-image-aliases-0.3.0.tgz) |
| 60 | [长文件复制断点定位](docs/lx-copy-frontier.md) | 从侧栏复制长文后，内容可能在中间悄悄截断。 | `/lxcopied help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-copy-frontier-0.3.0.tgz) |

## 常见问题

- **没有出现面板。** 核对版本、已启用的插件、当前 Web 配置和命令拼写。需要重启时先保存其他工作，再按宿主提示操作。
- **文件检查被拒绝。** 请用可信本地项目里的普通文件和相对路径，先检查宿主权限、文件大小及格式。不要为了重试而放宽全局权限。
- **可以处理机密文档吗？** 获准的助手可以调用部分文件工具。命令记录、内容或结果可能保留在会话中或进入模型输入。建议使用脱敏副本，避免读取账号凭据和私人资料。
- **如何移除？** 若保存过插件版本基线，可先在对应插件里清除。到插件页停用、卸载，按提示重启。既有会话和本地设置可能保留。旧宿主可重新安装[上一版的对应包](https://github.com/xytlx/LXDSHPlugins/releases/tag/v0.2.0)。升级 DSH 前请备份原配置。旧宿主可能无法读取新版迁移后的工作区和会话记录。

[反馈问题](https://github.com/xytlx/LXDSHPlugins/issues)时，请说明 DSH 版本、插件名和复现步骤。公开提交前务必去除私人信息，优先提供合成样例。

本项目由 xytlx 独立维护，与 DeepSeek 官方无隶属关系。[MIT 许可](LICENSE) · [权利与依赖](RIGHTS.md)

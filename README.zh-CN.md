# LXDSHPlugins · 中文上手指南

[English](README.md) · [离线图文目录](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.1.0/LXDSHPlugins.html) · [整版下载页](https://github.com/xytlx/LXDSHPlugins/releases/tag/v0.1.0) · [实测与局限](docs/testing.md#简体中文)

本系列有 20 款独立插件。v0.1.0 针对 Windows 上的 DSH Web **0.3.0-rc.5** 开发。先按实际问题试装一款。点击插件名查看面板实拍、详细参数与适用边界。

## 第一次安装

1. 确认 DSH 版本。把表中所需的 `.tgz` 保存到运行 DSH 的电脑上，保留原文件及其位置。下载 [SHA256SUMS.txt](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.1.0/SHA256SUMS.txt)，可在文件所在目录运行 `Get-FileHash .\lx-byte-selvedge-0.1.0.tgz`，将文件名换成自己的，核对对应行。
2. 在插件页选择安装第三方插件，填入本机这个压缩包的绝对路径。启用插件并按提示重启。HTML 文件双击后可查阅截图和命令，源码 ZIP 供开发者检查。
3. 在本地项目的会话中发送表里的命令。面板显示在输入框上方。首次使用显示英文，选「简体中文」即可切换。语言偏好按插件分别保存。

例如，安装首款后，用解压的本仓库作为本地项目。发送 `/lxread open examples/long-line.json`，再发送 `/lxread next`。如果第二段以完整的 🧭 开头且读到了结尾，就完成了一次无损续读。只装了插件时，也可以在自己的项目中用无敏感信息的 UTF-8 文件试读。

## 按问题选择

| 序号 | 说明与截图 | 适用情形 | 入口命令 | 下载 |
| --- | --- | --- | --- | --- |
| 01 | [超长文本续读](docs/lx-byte-selvedge.md) | 压缩 JSON 和日志的一整行被截断。 | `/lxread help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.1.0/lx-byte-selvedge-0.1.0.tgz) |
| 02 | [交付链接体检](docs/lx-link-caliper.md) | 交付说明中的本地链接打不开，行号也可能越界。 | `/lxlinks help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.1.0/lx-link-caliper-0.1.0.tgz) |
| 03 | [插件升级前后核对](docs/lx-bundle-ruler.md) | 只想更新一个插件，另一个插件被连带降级。 | `/lxbundles help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.1.0/lx-bundle-ruler-0.1.0.tgz) |
| 04 | [安装目录重叠预警](docs/lx-root-clearance.md) | 项目放进安装目录，覆盖升级时可能被清掉。 | `/lxroots help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.1.0/lx-root-clearance-0.1.0.tgz) |
| 05 | [技能包完整性检查](docs/lx-skill-packing-list.md) | 技能装了却找不到脚本，元数据有误也难发现。 | `/lxskill help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.1.0/lx-skill-packing-list-0.1.0.tgz) |
| 06 | [图片请求体积预算](docs/lx-image-request-size.md) | 多张图看似很小，编码后请求体超限。 | `/lximages help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.1.0/lx-image-request-size-0.1.0.tgz) |
| 07 | [表格导入体检](docs/lx-table-intake.md) | 表格打开后才发现分隔符、缺值和列数有问题。 | `/lxtable help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.1.0/lx-table-intake-0.1.0.tgz) |
| 08 | [文本编码与换行诊断](docs/lx-encoding-scout.md) | 文本看起来正常，另一个工具却因 BOM 或乱码读取失败。 | `/lxencoding help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.1.0/lx-encoding-scout-0.1.0.tgz) |
| 09 | [导出文本保真核对](docs/lx-export-text-check.md) | 文件能看，但导出后短语搜索失败。 | `/lxfidelity help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.1.0/lx-export-text-check-0.1.0.tgz) |
| 10 | [交付文件变化核验](docs/lx-deliverable-stamp.md) | 交付前后，文件可能无意换了版本。 | `/lxreceipt help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.1.0/lx-deliverable-stamp-0.1.0.tgz) |
| 11 | [执行主机与目录核对](docs/lx-host-bearing.md) | 右侧显示本地路径，任务却指向远程主机。 | `/lxwhere help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.1.0/lx-host-bearing-0.1.0.tgz) |
| 12 | [当前会话工具诊断](docs/lx-tool-presence-check.md) | 装了工具，仍不清楚当前会话如何调用。 | `/lxwhich help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.1.0/lx-tool-presence-check-0.1.0.tgz) |
| 13 | [后台任务离场检查](docs/lx-job-departure.md) | 中断会话后仍可能残留运行中的后台任务。 | `/lxjobs help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.1.0/lx-job-departure-0.1.0.tgz) |
| 14 | [工具耗时与失败统计](docs/lx-tool-latency-log.md) | 长任务中不知道哪个工具耗时最长、反复出错。 | `/lxtiming help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.1.0/lx-tool-latency-log-0.1.0.tgz) |
| 15 | [当前与默认模型核对](docs/lx-model-route-pair.md) | 运行中的模型与新会话默认模型不同，自动任务可能走错路由。 | `/lxroute help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.1.0/lx-model-route-pair-0.1.0.tgz) |
| 16 | [定时规则时区预演](docs/lx-cron-rehearsal.md) | 换时区或遇夏令时后难预测任务何时触发。 | `/lxcron help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.1.0/lx-cron-rehearsal-0.1.0.tgz) |
| 17 | [会话日志连续性检查](docs/lx-session-seams.md) | 会话日志副本缺头、断序，直接导入可能失败。 | `/lxlog help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.1.0/lx-session-seams-0.1.0.tgz) |
| 18 | [MCP 工具重名检查](docs/lx-mcp-name-audit.md) | 不同 MCP 服务与工具组合可能形成同一公开名称。 | `/lxmcp help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.1.0/lx-mcp-name-audit-0.1.0.tgz) |
| 19 | [上下文占用拆解](docs/lx-context-allotment.md) | 上下文快速膨胀，用户不知道该先减哪一块。 | `/lxcontext help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.1.0/lx-context-allotment-0.1.0.tgz) |
| 20 | [幻灯片版式差异核查](docs/lx-slide-concordance.md) | 交付 PPTX 只核对文字，遗漏字号、位置或颜色变化。 | `/lxslides help` | [安装包](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.1.0/lx-slide-concordance-0.1.0.tgz) |

## 常见问题

- **没有出现面板。** 核对版本、已启用的插件、当前 Web 配置和命令拼写。需要重启时先保存其他工作，再按宿主提示操作。
- **文件检查被拒绝。** 请用可信本地项目里的普通文件和相对路径，先检查宿主权限、文件大小及格式。不要为了重试而放宽全局权限。
- **可以处理机密文档吗？** 获准的助手可以调用部分文件工具。命令记录、内容或结果可能保留在会话中或进入模型输入。建议使用脱敏副本，避免读取账号凭据和私人资料。
- **如何移除？** 若保存过插件版本基线，可先在对应插件里清除。到插件页停用、卸载，按提示重启。既有会话和本地设置可能保留。首版没有可回退的旧公开版本。

本项目由 xytlx 独立维护，与 DeepSeek 官方无隶属关系。[MIT 许可](LICENSE) · [权利与依赖](RIGHTS.md)

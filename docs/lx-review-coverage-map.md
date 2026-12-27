# LXReviewCoverageMap · Review ownership map / 评审责任覆盖核对

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.0/lx-review-coverage-map-0.4.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-review-coverage-map/README.md) · [All plugins / 全部插件](../README.md)

## English

Map changed files to the last matching local ownership rule and flag uncertain cases. Choose the active rule file yourself. Verify uncertain patterns and owner eligibility in the hosting service.

Send `/lxowners help` in a local session. Replace example inputs with your own.

```text
/lxowners match CODEOWNERS | review.diff
```

![Instructions in DSH Web](screenshots/lx-review-coverage-map/help-en.png)

Supports simple paths, directory suffixes, *, ?, and standalone ** path segments. Negation, bracket classes and escaped patterns require manual review.

A later rule clears an earlier assignment. Other files have a matching owner or no matching rule.

![Review ownership map in DSH Web](screenshots/lx-review-coverage-map/en.png)

Rules up to 256 KiB and patch up to 2 MiB. Limited wildcard syntax. No access checks or assignment. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

用本地 CODEOWNERS 的受支持规则映射本次差异，给出最后命中规则、未覆盖文件与需人工判断的模式。自行选择当前有效的规则文件。需在托管平台复核不确定的模式和负责人资格。

在本地会话输入 `/lxowners help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxowners match CODEOWNERS | review.diff
```

![插件用法](screenshots/lx-review-coverage-map/help-zh-CN.png)

支持普通路径、目录后缀、*、? 和独立的 ** 路径段。否定、方括号及转义模式需人工判断。

后续规则清空了先前的负责人，其他文件则分别命中有效规则或未匹配。

![评审责任覆盖核对实装效果](screenshots/lx-review-coverage-map/zh-CN.png)

规则文件最多 256 KiB，补丁最多 2 MiB。支持部分通配语法，不查权限，不指派人员。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.4.0-rc.1 · Synthetic local samples / 合成本地样例

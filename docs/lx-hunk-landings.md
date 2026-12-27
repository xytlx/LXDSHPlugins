# LXHunkLandings · Patch position check / 补丁落点核对

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.0/lx-hunk-landings-0.3.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-hunk-landings/README.md) · [All plugins / 全部插件](../README.md)

## English

Check where each original patch hunk matches a local file and flag ambiguous or shifted positions. Enter a unified patch for one file and the target before applying the patch.

Send `/lxhunks help` in a local session. Replace example inputs with your own.

```text
/lxhunks match update.diff | source.txt
```

![Instructions in DSH Web](screenshots/lx-hunk-landings/help-en.png)

Inserted context shifts the first hunk, while repeated lines leave the second ambiguous.

![Patch position check in DSH Web](screenshots/lx-hunk-landings/en.png)

UTF-8 patch up to 1 MiB and target up to 2 MiB. Exact independent matches of old lines, including final newline status. Up to 500 hunks and 150,000 lines with an 8 million comparison budget. No patch application or overlap simulation. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

将单文件统一差异与目标文本逐段比对，区分原位、唯一偏移、多处匹配及不匹配。输入单文件统一差异和应用前的目标文件。

在本地会话输入 `/lxhunks help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxhunks match update.diff | source.txt
```

![插件用法](screenshots/lx-hunk-landings/help-zh-CN.png)

前文新增一行导致第一段偏移，第二段出现多个可能位置。

![补丁落点核对实装效果](screenshots/lx-hunk-landings/zh-CN.png)

UTF-8 补丁限 1 MiB，原文限 2 MiB。逐段独立精确匹配旧行，核对文件末尾换行。最多 500 段、15 万行，核对规模限两者乘积 800 万。不应用补丁，不模拟片段间重叠。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.3.0-rc.5 · Synthetic local samples / 合成本地样例

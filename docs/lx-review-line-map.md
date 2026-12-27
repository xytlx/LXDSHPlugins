# LXReviewLineMap · Review line mapping / 评审行号迁移

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.0/lx-review-line-map-0.4.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-review-line-map/README.md) · [All plugins / 全部插件](../README.md)

## English

Map review comments from old file lines to new locations in a saved patch. Enter a path relative to the repository and comma-separated original line numbers. Re-anchor removed lines manually.

Send `/lxlinemap help` in a local session. Replace example inputs with your own.

```text
/lxlinemap map review.diff | src/main.js | 2,5,9
```

![Instructions in DSH Web](screenshots/lx-review-line-map/help-en.png)

Use git diff --no-color BASE HEAD > review.diff with your own refs. An offset outside the hunks assumes the line exists in the original.

An insertion moves an existing comment. A replaced line needs a new anchor and an unchanged line later in the file shifts by two.

![Review line mapping in DSH Web](screenshots/lx-review-line-map/en.png)

Complete unified diff up to 2 MiB and 100 queries. Lines outside hunks use offsets. File length cannot be verified. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

按统一补丁将旧文件行号映射到新位置，标出被删除、重命名或需要重新定位的评论。输入仓库相对路径和逗号分隔的原始行号。被移除的行需人工重定位。

在本地会话输入 `/lxlinemap help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxlinemap map review.diff | src/main.js | 2,5,9
```

![插件用法](screenshots/lx-review-line-map/help-zh-CN.png)

可用 git diff --no-color BASE HEAD > review.diff 导出，替换成自己的版本。块外偏移假设原始行号存在。

插入会移动旧评论。被替换行需重新定位，后面的未变行则整体后移两行。

![评审行号迁移实装效果](screenshots/lx-review-line-map/zh-CN.png)

完整统一差异最多 2 MiB、100 个行号。块外按偏移推算，无法核实原文件长度。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.4.0-rc.1 · Synthetic local samples / 合成本地样例

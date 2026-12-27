# LXBookmarkFieldCheck · Word cross-references / Word 交叉引用核查

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.0/lx-bookmark-field-check-0.4.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-bookmark-field-check/README.md) · [All plugins / 全部插件](../README.md)

## English

Trace bookmark names and broken Word cross-references across split field instructions. Look up the reported target in the bookmarks dialog. Refresh fields after reviewing ambiguous names.

Send `/lxbookmarks help` in a local session. Replace example inputs with your own.

```text
/lxbookmarks audit paper.docx
```

![Instructions in DSH Web](screenshots/lx-bookmark-field-check/help-en.png)

Duplicate names are compared without case. A valid target does not mean that Word has refreshed the displayed text.

Two field targets are missing and one target has duplicate bookmark definitions. The source contains split field instructions.

![Word cross-references in DSH Web](screenshots/lx-bookmark-field-check/en.png)

Up to 20 MiB DOCX. Scans saved REF, PAGEREF, NOTEREF and internal hyperlink targets. No field evaluation. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

核对 Word 内部书签、跳转和 REF 类域，定位失效目标、重复书签和无法确定的字段。在书签列表查找报告中的目标。核对重名后再由编辑器更新域。

在本地会话输入 `/lxbookmarks help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxbookmarks audit paper.docx
```

![插件用法](screenshots/lx-bookmark-field-check/help-zh-CN.png)

书签名称忽略大小写比较。目标有效并不保证 Word 已经刷新显示文字。

两个域的目标缺失，一个目标对应重名书签。样例还包含拆分为多段的域指令。

![Word 交叉引用核查实装效果](screenshots/lx-bookmark-field-check/zh-CN.png)

DOCX 限 20 MiB，检查已保存的 REF、PAGEREF、NOTEREF 和内部链接目标，不求解域。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.4.0-rc.1 · Synthetic local samples / 合成本地样例

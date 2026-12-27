# LXRevisionResidue · Word review leftovers / Word 批注修订清点

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.0/lx-revision-residue-0.4.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-revision-residue/README.md) · [All plugins / 全部插件](../README.md)

## English

Count unresolved tracked edits and comment anchors without showing names or text. Open the indicated parts in a trusted editor. Review orphan comment definitions and missing anchors separately.

Send `/lxrevisions help` in a local session. Replace example inputs with your own.

```text
/lxrevisions inspect review.docx
```

![Instructions in DSH Web](screenshots/lx-revision-residue/help-en.png)

A single edit may create several markup elements. An orphan means a comment definition has no matching comment reference in the scanned parts.

The file contains three insertion elements, a header deletion and an orphan comment. The report omits the author and review text.

![Word review leftovers in DSH Web](screenshots/lx-revision-residue/en.png)

Conventional DOCX up to 20 MiB. Counts markup elements in story parts. No acceptance, cleanup or redaction. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

区分 Word 文档批注与修订，在正文和页眉页脚定位未清理的更改及缺少锚点的批注。在可信编辑器中核对列出的部件。单独检查孤立批注和缺失的锚点。

在本地会话输入 `/lxrevisions help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxrevisions inspect review.docx
```

![插件用法](screenshots/lx-revision-residue/help-zh-CN.png)

一次编辑可能产生多个修订标记。孤立批注指已扫描部件中未发现对应引用的批注定义。

文件含三处插入标记、页眉删除和孤立批注。报告不显示作者与批注正文。

![Word 批注修订清点实装效果](screenshots/lx-revision-residue/zh-CN.png)

常规 DOCX 限 20 MiB，按正文等部件中的标记元素计数。不接受修订，不清理或脱敏原文件。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.4.0-rc.1 · Synthetic local samples / 合成本地样例

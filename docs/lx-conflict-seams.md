# LXConflictSeams · Merge conflict map / 合并冲突分段

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.0/lx-conflict-seams-0.3.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-conflict-seams/README.md) · [All plugins / 全部插件](../README.md)

## English

Locate both sides and the optional base of Git merge conflicts, including broken markers. Enter a merged file. The report points to line ranges without displaying the content.

Send `/lxconflicts help` in a local session. Replace example inputs with your own.

```text
/lxconflicts locate merged.txt
```

![Instructions in DSH Web](screenshots/lx-conflict-seams/help-en.png)

A diff3 block has a common base. A second conflict is still open.

![Merge conflict map in DSH Web](screenshots/lx-conflict-seams/en.png)

UTF-8 up to 2 MiB and 150,000 lines. Markers start in column one with a run of at least three symbols. Check lookalikes in examples, comments or ordinary text. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

定位普通与 diff3 冲突块，列出各侧行号、宽度不一致和未闭合的标记。输入合并中的文件。报告给出各侧行号，不展示冲突正文。

在本地会话输入 `/lxconflicts help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxconflicts locate merged.txt
```

![插件用法](screenshots/lx-conflict-seams/help-zh-CN.png)

第一处三方冲突含共同基线，第二处缺少结束标记。

![合并冲突分段实装效果](screenshots/lx-conflict-seams/zh-CN.png)

UTF-8 文本限 2 MiB、15 万行。匹配行首连续至少三个相同标记字符。示例、注释与普通文本中相似写法需人工核对。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.3.0-rc.5 · Synthetic local samples / 合成本地样例

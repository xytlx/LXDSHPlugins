# LXCopyFrontier · Copied text boundary / 长文件复制断点定位

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.2.0/lx-copy-frontier-0.2.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-copy-frontier/README.md) · [All plugins / 全部插件](../README.md)

## English

Compare a saved paste with its source and find the first missing UTF-8 byte, line and column. Save the pasted text in a separate project file. Enter the source first. Clipboard access is unnecessary.

Send `/lxcopied help` in a local session. Replace example inputs with your own.

```text
/lxcopied compare source.txt | pasted.txt
```

![Instructions in DSH Web](screenshots/lx-copy-frontier/help-en.png)

A pasted copy stops after 5,000 lines. The report identifies the next original byte despite different line endings.

![Copied text boundary in DSH Web](screenshots/lx-copy-frontier/en.png)

Two UTF-8 files up to 12 MiB each. Compares Unicode code points and folds CR, LF and CRLF. Byte offsets include a leading byte-order mark. Does not display the text itself. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

比较源文本与保存的粘贴副本，识别完整、仅换行变化、前缀截断与中间改动，给出续接位置。先将粘贴内容保存为项目内的独立文件。原文填在前面，无需访问剪贴板。

在本地会话输入 `/lxcopied help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxcopied compare source.txt | pasted.txt
```

![插件用法](screenshots/lx-copy-frontier/help-zh-CN.png)

粘贴副本在第 5,000 行后中断。即使换行不同，仍能定位原文续接字节。

![长文件复制断点定位实装效果](screenshots/lx-copy-frontier/zh-CN.png)

两个 UTF-8 文件各限 12 MiB。按 Unicode 码点比较，统一处理 CR、LF 与 CRLF。字节偏移包含开头的字节顺序标记。不显示文件正文。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.3.0-rc.5 · Synthetic local samples / 合成本地样例

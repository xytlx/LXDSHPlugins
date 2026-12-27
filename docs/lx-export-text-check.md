# LXExportTextCheck · Text fidelity check / 导出文本保真核对

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-export-text-check-0.3.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-export-text-check/README.md) · [All plugins / 全部插件](../README.md)

## English

Compare original text with an extracted export and locate the first meaningful change. Enter two UTF-8 text files separated by |, with the original on the left.

Send `/lxfidelity help` in a local session. Replace example inputs with your own.

```text
/lxfidelity check before.txt | after.txt
```

![Instructions in DSH Web](screenshots/lx-export-text-check/help-en.png)

The first content change is located in the extracted text, without printing either document.

![Text fidelity check in DSH Web](screenshots/lx-export-text-check/en.png)

Up to 2 MiB per file. Reports byte-order-mark, line-ending, whitespace-only and content differences. Positions count Unicode code points from 1 after normalizing line breaks. For content comparisons the first differing non-whitespace code points are located separately. Whitespace changes may still matter. Extract the text first. Layout, images, PDFs and OCR are outside this check. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

比较原文与从导出件提取的两份 UTF-8 文本，区分空白变化和实质差异。用 | 分隔两个 UTF-8 文本，原文在左，导出件提取文本在右。

在本地会话输入 `/lxfidelity help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxfidelity check before.txt | after.txt
```

![插件用法](screenshots/lx-export-text-check/help-zh-CN.png)

定位两份文本首个实质差异，不展示原文。

![导出文本保真核对实装效果](screenshots/lx-export-text-check/zh-CN.png)

每份最多 2 MiB。区分 BOM、换行、空白和内容变化。统一换行后按 Unicode 码点从 1 计数，内容差异分别定位两边首个不同的非空白字符。空白变化也可能影响含义。请先提取文本，不核验版面、图片、PDF 本体或 OCR 准确性。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.3.0-rc.5 · Synthetic local samples / 合成本地样例

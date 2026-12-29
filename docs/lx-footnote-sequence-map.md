# LXFootnoteSequenceMap · Footnote renumbering / 脚注引用重排

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-footnote-sequence-map-0.4.1.tgz) · [Full instructions / 安装与卸载](../packages/lx-footnote-sequence-map/README.md) · [All plugins / 全部插件](../README.md)

## English

Renumber Markdown footnotes by first use and preview the revised text. Resolve duplicate definitions and missing targets first. Check the preview before replacing your own copy.

Send `/lxfootnotes help` in a local session. Replace example inputs with your own.

```text
/lxfootnotes reorder notes.md
```

![Instructions in DSH Web](screenshots/lx-footnote-sequence-map/help-en.png)

Use [^note] for a reference and [^note]: text on its own line for a definition. Review any unused definitions retained at the end.

References appear in a different order from the definitions. Repeated citations retain the same number in the preview.

![Footnote renumbering in DSH Web](screenshots/lx-footnote-sequence-map/en.png)

Up to 32 KiB, straight labels and single-line definitions. Fenced blocks and inline code are kept. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

沿正文首次引用排序脚注并生成预览，检查缺项、重名和未用脚注，不改代码示例。先处理重名或缺失的定义。替换原稿前核对预览。

在本地会话输入 `/lxfootnotes help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxfootnotes reorder notes.md
```

![插件用法](screenshots/lx-footnote-sequence-map/help-zh-CN.png)

引用写作 [^note]，定义单独一行写作 [^note]: 文字。未引用的定义会排到最后，需人工核对。

引用顺序与定义行不一致。预览中多次引用同一脚注仍使用相同编号。

![脚注引用重排实装效果](screenshots/lx-footnote-sequence-map/zh-CN.png)

限 32 KiB、常规标识和单行定义。保留围栏和行内代码。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.4.0-rc.1 · Synthetic local samples / 合成本地样例

# LXSlideConcordance · Slide layout comparison / 幻灯片版式差异核查

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.1.0/lx-slide-concordance-0.1.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-slide-concordance/README.md) · [All plugins / 全部插件](../README.md)

## English

Compare explicit shape positions, sizes and text styles between two PowerPoint files. Enter two .pptx paths separated by |. Compare slides by display order and shapes by ID.

Send `/lxslides help` in a local session. Replace example inputs with your own.

```text
/lxslides check reference.pptx | draft.pptx
```

![Instructions in DSH Web](screenshots/lx-slide-concordance/help-en.png)

Slide 2 contains the same text, but the shape moved and its font size changed from 18 to 24 pt.

![Slide layout comparison in DSH Web](screenshots/lx-slide-concordance/en.png)

Up to 20 MiB, 2,500 ZIP entries, 120 slides and 24 MiB of selected XML per file. Local ZIP parts only. Compares explicit transforms, font sizes, faces and color references in conventional OOXML slides. Recreated IDs can appear as additions or removals. No rendering, text comparison, theme resolution, animations, external links or embedded object execution. Unsupported packages fail closed. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

对照两份演示文稿的可读版式属性，按页和形状报告变化。用 | 分隔两份 .pptx。按演示顺序对齐页码，按形状 ID 核对变化。

在本地会话输入 `/lxslides help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxslides check reference.pptx | draft.pptx
```

![插件用法](screenshots/lx-slide-concordance/help-zh-CN.png)

第 2 页文字未变，形状位置改变，字号从 18 pt 改为 24 pt。

![幻灯片版式差异核查实装效果](screenshots/lx-slide-concordance/zh-CN.png)

每份上限 20 MiB、2500 个 ZIP 条目、120 页和 24 MiB 选定 XML。只读包内指定部件。比较常规 OOXML 页中的显式位置、尺寸、字号、字体和颜色引用。重建形状 ID 可能显示为新增或移除。不渲染、不比较正文、不展开主题、不处理动画或访问外部链接、不执行嵌入对象。不支持的格式会拒绝检查。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.3.0-rc.5 · Synthetic local samples / 合成本地样例

# LXDeckDisclosure · Hidden slide content / 幻灯片隐藏内容清点

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-deck-disclosure-0.4.1.tgz) · [Full instructions / 安装与卸载](../packages/lx-deck-disclosure/README.md) · [All plugins / 全部插件](../README.md)

## English

Count hidden slides, notes and comments in presentation order without showing their text. Enter a presentation before sharing it. Review hidden pages and note-bearing shapes in slide order.

Send `/lxhidden help` in a local session. Replace example inputs with your own.

```text
/lxhidden inspect talk.pptx
```

![Instructions in DSH Web](screenshots/lx-deck-disclosure/help-en.png)

Slide 2 is hidden and contains notes. Slide 3 is visible but also contains notes.

![Hidden slide content in DSH Web](screenshots/lx-deck-disclosure/en.png)

Up to 500 slides. Counts nonblank note shapes and recognized comment records. Excludes common number, date and footer placeholders. Unlinked parts and unsupported relationships require review. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

按幻灯片顺序列出隐藏页、非占位备注与批注计数，不显示文字内容。分享前输入演示文稿，按演示顺序核对隐藏页和带备注的文本形状。

在本地会话输入 `/lxhidden help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxhidden inspect talk.pptx
```

![插件用法](screenshots/lx-deck-disclosure/help-zh-CN.png)

第 2 页隐藏且有备注，第 3 页可见但也含备注。

![幻灯片隐藏内容清点实装效果](screenshots/lx-deck-disclosure/zh-CN.png)

最多 500 页。统计含内容的备注形状和可识别的批注记录，排除常见页码、日期与页脚占位符。未关联部件及不支持的关系需复核。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.4.0-rc.1 · Synthetic local samples / 合成本地样例

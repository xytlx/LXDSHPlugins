# LXPageGutterLens · Word page geometry / Word 页面尺寸体检

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-page-gutter-lens-0.3.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-page-gutter-lens/README.md) · [All plugins / 全部插件](../README.md)

## English

Check DOCX page geometry by section and find invalid paper sizes, margins and usable regions. Enter a Word document to compare explicit section settings in millimetres.

Send `/lxpagesize help` in a local session. Replace example inputs with your own.

```text
/lxpagesize inspect handout.docx
```

![Instructions in DSH Web](screenshots/lx-page-gutter-lens/help-en.png)

An A4 document changes from portrait to landscape, changing the usable text area.

![Word page geometry in DSH Web](screenshots/lx-page-gutter-lens/en.png)

Up to 500 sections. Uses standard twip values, margins and binding. Inherited values are reported as unknown. Rendering and printer limits are outside the check. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

按节核对 DOCX 显式纸张尺寸、方向和页边距，标出零尺寸、缺失设置及可用区域异常。输入 Word 文档，逐节核对明确设置的尺寸，单位为毫米。

在本地会话输入 `/lxpagesize help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxpagesize inspect handout.docx
```

![插件用法](screenshots/lx-page-gutter-lens/help-zh-CN.png)

A4 文档由纵向切换为横向，正文可用区域随之变化。

![Word 页面尺寸体检实装效果](screenshots/lx-page-gutter-lens/zh-CN.png)

最多 500 节。按标准缇值、页边距和装订线核算，继承设置标为未知。不模拟排版引擎或打印机边界。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.3.0-rc.5 · Synthetic local samples / 合成本地样例

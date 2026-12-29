# LXSlashPromptLens · Accidental skill triggers / 技能误触预览

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-slash-prompt-lens-0.4.1.tgz) · [Full instructions / 安装与卸载](../packages/lx-slash-prompt-lens/README.md) · [All plugins / 全部插件](../README.md)

## English

Preview stand-alone slash tokens in a draft against visible skill names. Paste one line here. A slash word in a quoted example may still act as a trigger.

Send `/lxtriggers help` in a local session. Replace example inputs with your own.

```text
/lxtriggers scan Example: /mapdata and /unknown
```

![Instructions in DSH Web](screenshots/lx-slash-prompt-lens/help-en.png)

A slash word in a sentence matches an available skill. Another one is unknown.

![Accidental skill triggers in DSH Web](screenshots/lx-slash-prompt-lens/en.png)

Preview only for the bundled 0.3.0-rc.5 / 0.4.0-rc.1 gesture syntax. Uses local skill metadata, up to 5,000 entries, and one line of at most 4,096 characters. Locations count Unicode code points. A manual preview does not intercept or send the draft. DSH may retain command data. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

把待发送文本与当前可见的技能名交叉核对，标出斜杠触发词及所处位置。粘贴一行草稿。引用或示例中由空白分隔的斜杠词也可能触发。

在本地会话输入 `/lxtriggers help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxtriggers scan Example: /mapdata and /unknown
```

![插件用法](screenshots/lx-slash-prompt-lens/help-zh-CN.png)

句中一个斜杠词匹配到可见技能，另一个未注册。

![技能误触预览实装效果](screenshots/lx-slash-prompt-lens/zh-CN.png)

按 0.3.0-rc.5 / 0.4.0-rc.1 的手势语法预览。仅查本地目录元数据，限 5,000 项和 4,096 字符的单行草稿。列按 Unicode 码点计。不会拦截或代发草稿，宿主可能留存命令数据。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.4.0-rc.1 · Synthetic local samples / 合成本地样例

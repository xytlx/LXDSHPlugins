# LXMarkupLossCheck · Inline markup hazards / 行内标记误渲染定位

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.0/lx-markup-loss-check-0.4.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-markup-loss-check/README.md) · [All plugins / 全部插件](../README.md)

## English

Locate possible raw tags, hard breaks and emphasis that may render unexpectedly. Inspect the line and column in the source. Escape literal syntax or use inline code for literal tags.

Send `/lxmarkup help` in a local session. Replace example inputs with your own.

```text
/lxmarkup scan draft.md
```

![Instructions in DSH Web](screenshots/lx-markup-loss-check/help-en.png)

Column numbers start at one in UTF-16 code units. Double-check whether the apparent markup is intentional before escaping it.

A literal tag and trailing spaces may change the rendered text. The report gives locations to inspect.

![Inline markup hazards in DSH Web](screenshots/lx-markup-loss-check/en.png)

Up to 1 MiB. Heuristics on one line at a time. The active renderer may handle the syntax differently. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

在 Markdown 正文中定位容易被当作标签、强调或删除线的字符，给出逐行转义建议。按行列核对源文。对字面语法加转义，标签示例可放进行内代码。

在本地会话输入 `/lxmarkup help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxmarkup scan draft.md
```

![插件用法](screenshots/lx-markup-loss-check/help-zh-CN.png)

列号按 UTF-16 代码单元从 1 开始。先确认标记是否本来就需要渲染，再决定是否转义。

正文里的字面标签和行尾空格可能改变渲染效果，按行列位置复核。

![行内标记误渲染定位实装效果](screenshots/lx-markup-loss-check/zh-CN.png)

最多 1 MiB。按单行启发式定位，实际渲染器的语法处理可能不同。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.4.0-rc.1 · Synthetic local samples / 合成本地样例

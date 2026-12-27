# LXHeadingLinkMap · Heading link repair / 文档目录与锚点修正

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.0/lx-heading-link-map-0.4.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-heading-link-map/README.md) · [All plugins / 全部插件](../README.md)

## English

Create a nested table of contents and locate broken same-page links. Copy the generated outline. Check duplicate headings and link suggestions against the target renderer.

Send `/lxoutline help` in a local session. Replace example inputs with your own.

```text
/lxoutline build guide.md
```

![Instructions in DSH Web](screenshots/lx-heading-link-map/help-en.png)

Check links with capitalization changes first. If the destination uses custom anchor rules, verify the preview before pasting.

A heading repeats, one link has the wrong case and a second link has no target. The outline includes a Chinese heading.

![Heading link repair in DSH Web](screenshots/lx-heading-link-map/en.png)

Up to 1 MiB. ATX headings and inline fragment links using an approximate GitHub-style slug. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

生成可复制的 Markdown 分级目录，逐条核对本文锚点，列出重名标题和失效跳转。可复制生成的分级目录。按实际渲染器复核重复标题和修正建议。

在本地会话输入 `/lxoutline help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxoutline build guide.md
```

![插件用法](screenshots/lx-heading-link-map/help-zh-CN.png)

优先核对大小写变化。目标平台可能使用自定义锚点规则，粘贴前先预览。

标题重复，一处跳转大小写不符，另一处缺少目标。目录中还包含中文标题。

![文档目录与锚点修正实装效果](screenshots/lx-heading-link-map/zh-CN.png)

最多 1 MiB，仅处理井号标题和内联页内链接。锚点按近似 GitHub 的规则生成。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.4.0-rc.1 · Synthetic local samples / 合成本地样例

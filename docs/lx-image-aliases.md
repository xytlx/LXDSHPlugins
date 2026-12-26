# LXImageAliases · Reference image migration / 引用式图片迁移

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.2.0/lx-image-aliases-0.2.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-image-aliases/README.md) · [All plugins / 全部插件](../README.md)

## English

Turn unambiguous local Markdown image references into copyable inline syntax and flag missing definitions. Enter a Markdown file. Copy suggested inline replacements without editing the original.

Send `/lxrefs help` in a local session. Replace example inputs with your own.

```text
/lxrefs convert article.md
```

![Instructions in DSH Web](screenshots/lx-image-aliases/help-en.png)

Two references expand to inline image syntax, while an undefined label and a web URL remain untouched.

![Reference image migration in DSH Web](screenshots/lx-image-aliases/en.png)

UTF-8 up to 2 MiB, 60,000 lines and 4,000 references. Simple one-line definitions only. External and ambiguous references are skipped. File existence is not checked. A result can contain alt text, local paths and titles. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

解析 Markdown 的本地引用式图片，生成可复制的行内写法，指出未定义与冲突引用。输入 Markdown 文件，复制建议的行内写法，原文件保持不变。

在本地会话输入 `/lxrefs help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxrefs convert article.md
```

![插件用法](screenshots/lx-image-aliases/help-zh-CN.png)

两处引用展开为行内图片，未定义的标签和网络地址保留待查。

![引用式图片迁移实装效果](screenshots/lx-image-aliases/zh-CN.png)

UTF-8 限 2 MiB、6 万行、4,000 项引用。仅处理简单单行定义。跳过外链和歧义项，不检查图片存在性。结果可能包含替代文字、本地路径与标题。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.3.0-rc.5 · Synthetic local samples / 合成本地样例

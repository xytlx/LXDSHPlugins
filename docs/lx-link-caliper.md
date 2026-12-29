# LXLinkCaliper · Delivery link check / 交付链接体检

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-link-caliper-0.4.1.tgz) · [Full instructions / 安装与卸载](../packages/lx-link-caliper/README.md) · [All plugins / 全部插件](../README.md)

## English

Check local Markdown links and line numbers before sharing your work. Use a project-relative Markdown file. Web links and code examples are skipped.

Send `/lxlinks help` in a local session. Replace example inputs with your own.

```text
/lxlinks check report.md
```

![Instructions in DSH Web](screenshots/lx-link-caliper/help-en.png)

The sample report links to a missing image and a line outside the text file.

![Delivery link check in DSH Web](screenshots/lx-link-caliper/en.png)

Up to 1 MiB of UTF-8 Markdown and 80 inline local links. Line references use #L12 or #L12-L20 and read targets up to 2 MiB. Unreadable, unsafe and oversized targets require review. This is a focused scanner for common inline links, not a complete Markdown parser. It does not open links or verify how another application navigates them. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

检查 Markdown 里的相对路径、盘符、缺件、编码空格和行号。输入项目内 Markdown 文件路径。跳过网络链接和代码示例。

在本地会话输入 `/lxlinks help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxlinks check report.md
```

![插件用法](screenshots/lx-link-caliper/help-zh-CN.png)

示例报告中有缺失的图片和超出文件长度的行号。

![交付链接体检实装效果](screenshots/lx-link-caliper/zh-CN.png)

最多检查 1 MiB 的 UTF-8 Markdown 和 80 个行内本地链接。行号格式为 #L12 或 #L12-L20，目标文件上限 2 MiB。不可读、不安全和超限目标需复核。面向常用行内链接，不覆盖所有 Markdown 语法。不会打开链接，也不验证其他应用的实际跳转。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.4.0-rc.1 · Synthetic local samples / 合成本地样例

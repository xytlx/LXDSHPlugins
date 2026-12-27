# LXRootNestLens · Workspace folder preview / 多根工作区导入预览

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.0/lx-root-nest-lens-0.3.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-root-nest-lens/README.md) · [All plugins / 全部插件](../README.md)

## English

Preview duplicate, nested, variable and remote roots in a local VS Code workspace file. Enter a .code-workspace file. The report points to rows in the folders list.

Send `/lxfolders help` in a local session. Replace example inputs with your own.

```text
/lxfolders preview research.code-workspace
```

![Instructions in DSH Web](screenshots/lx-root-nest-lens/help-en.png)

A repeated path and a nested root appear next to one remote target and one unresolved variable.

![Workspace folder preview in DSH Web](screenshots/lx-root-nest-lens/en.png)

Up to 512 KiB and 500 folders in UTF-8 JSON with comments and trailing commas. Drive paths ignore case. Relative paths, POSIX roots and Windows drives are separate groups. Compares names only. No disk existence, link resolution or variable expansion. No folders are opened. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

读取 .code-workspace，解析相对目录和路径风格，区分重复、嵌套、未展开变量与远程项。输入 .code-workspace 路径。报告中的编号对应 folders 中的顺序。

在本地会话输入 `/lxfolders help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxfolders preview research.code-workspace
```

![插件用法](screenshots/lx-root-nest-lens/help-zh-CN.png)

一组重复路径和一项嵌套与远程目标、未展开变量分别标出。

![多根工作区导入预览实装效果](screenshots/lx-root-nest-lens/zh-CN.png)

支持 512 KiB、500 个文件夹以内的 UTF-8 JSONC，允许注释和尾逗号。盘符路径忽略大小写，相对、POSIX 和盘符路径分组核对。不检查存在性、链接或变量实际值，不打开目标目录。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.3.0-rc.5 · Synthetic local samples / 合成本地样例

# LXLineTreaty · Line-ending policy conflicts / 换行规则冲突核对

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.2.0/lx-line-treaty-0.2.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-line-treaty/README.md) · [All plugins / 全部插件](../README.md)

## English

Compare root EditorConfig and Git line-ending rules against the actual line breaks of one UTF-8 file. Enter a target file. Root .editorconfig and .gitattributes are read alongside it.

Send `/lxeolrules help` in a local session. Replace example inputs with your own.

```text
/lxeolrules check run.cmd
```

![Instructions in DSH Web](screenshots/lx-line-treaty/help-en.png)

A batch file has both LF and CRLF while the two root policies disagree.

![Line-ending policy conflicts in DSH Web](screenshots/lx-line-treaty/en.png)

Target up to 4 MiB. Each root rule file up to 128 KiB and 4,096 lines. Supports simple *, ** and ? patterns plus EditorConfig brace lists. Nested, global, case-folding and platform defaults require separate review. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

对指定文件匹配根目录 EditorConfig 与 Git 属性中的换行规则，列出来源行和实测差异。输入待查文件，插件会同时读取项目根目录的 .editorconfig 和 .gitattributes。

在本地会话输入 `/lxeolrules help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxeolrules check run.cmd
```

![插件用法](screenshots/lx-line-treaty/help-zh-CN.png)

批处理文件混用两种换行，两份根规则也不一致。

![换行规则冲突核对实装效果](screenshots/lx-line-treaty/zh-CN.png)

目标限 4 MiB。两份根规则各限 128 KiB、4,096 行。支持简单的 *、**、? 和 EditorConfig 花括号枚举。嵌套、全局、大小写折叠和平台默认规则请另查。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.3.0-rc.5 · Synthetic local samples / 合成本地样例

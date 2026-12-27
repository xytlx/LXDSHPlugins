# LXToolSpelling · Tool spelling suggestions / 工具名纠错建议

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-tool-spelling-0.3.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-tool-spelling/README.md) · [All plugins / 全部插件](../README.md)

## English

Suggest close spellings for a tool name using only the current direct tool list. Enter just the name. A distance of zero also covers differences in case or separators.

Send `/lxspell help` in a local session. Replace example inputs with your own.

```text
/lxspell suggest raed
```

![Instructions in DSH Web](screenshots/lx-tool-spelling/help-en.png)

An adjacent letter swap leads back to a visible tool name.

![Tool spelling suggestions in DSH Web](screenshots/lx-tool-spelling/en.png)

Ranks up to six names from at most 5,000 direct entries. Adjacent swaps count as one edit. Results are spelling hints, not a permission or availability test for indirect SDK calls. Up to 128 characters. No calls are made. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

与当前会话可见工具做近似拼写匹配，展示替代名称与编辑距离，不执行调用。仅输入工具名。距离 0 也可能表示只有大小写或分隔符差异。

在本地会话输入 `/lxspell help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxspell suggest raed
```

![插件用法](screenshots/lx-tool-spelling/help-zh-CN.png)

交换相邻字母后匹配到会话中可见的工具名。

![工具名纠错建议实装效果](screenshots/lx-tool-spelling/zh-CN.png)

从最多 5,000 个直接入口中列出前 6 项。相邻字母换位计一次编辑。只提供拼写线索，不核对间接 SDK 调用的权限。工具名最多 128 个字符，不发起调用。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.3.0-rc.5 · Synthetic local samples / 合成本地样例

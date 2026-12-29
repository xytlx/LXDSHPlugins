# LXSkillCatalogWeight · Skill catalog sizing / 技能目录负担分析包

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-skill-catalog-weight-0.4.1.tgz) · [Full instructions / 安装与卸载](../packages/lx-skill-catalog-weight/README.md) · [All plugins / 全部插件](../README.md)

## English

Measure UTF-8 description bytes by skill provider and invocation visibility. Use a local session with skills enabled. Check the biggest descriptions before revising your own catalog.

Send `/lxskillsize help` in a local session. Replace example inputs with your own.

```text
/lxskillsize scan
```

![Instructions in DSH Web](screenshots/lx-skill-catalog-weight/help-en.png)

A description only counts toward model visibility if the provider marks it model-invocable. The top descriptions can guide manual cleanup.
In the DSH skill chooser, select lx-skill-catalog-weight to request the companion workflow. This optional action can send context to your configured model. The local check works independently.

The temporary host lists skill descriptions by provider. The model-facing byte count excludes user-only instructions.

![Skill catalog sizing in DSH Web](screenshots/lx-skill-catalog-weight/en.png)

Up to 5,000 listed skills. Measures descriptions, not model tokens or actual prompt usage. No skill bodies are loaded. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

提供目录精简技能，配套统计当前可见技能名和描述的字节量，按提供方给出占比和大项。在启用技能的本地会话中使用。修改自有目录前，先核对描述占用较大的条目。

在本地会话输入 `/lxskillsize help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxskillsize scan
```

![插件用法](screenshots/lx-skill-catalog-weight/help-zh-CN.png)

仅在提供方标为模型可调用时，描述才纳入模型可见量。可从较长描述入手人工精简。
在 DSH 技能选择器中选择 lx-skill-catalog-weight 可调用随附流程。此可选操作可能把上下文发送给配置的模型。本地检查可独立使用。

在临时环境按提供方统计描述字节，模型可见量排除了仅用户可调用的技能。

![技能目录负担分析包实装效果](screenshots/lx-skill-catalog-weight/zh-CN.png)

最多 5,000 条，以描述字节数为准，无法代表模型词元或实际提示用量。不加载技能正文。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.4.0-rc.1 · Synthetic local samples / 合成本地样例

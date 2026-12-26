# LXSkillCueShelf · Skill finder by task / 按用途找技能

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.2.0/lx-skill-cue-shelf-0.2.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-skill-cue-shelf/README.md) · [All plugins / 全部插件](../README.md)

## English

Find registered skills by task words and separate user and model entry points. Search by name or purpose. Add | user or | model to filter who can invoke it.

Send `/lxfindskill help` in a local session. Replace example inputs with your own.

```text
/lxfindskill find table
```

![Instructions in DSH Web](screenshots/lx-skill-cue-shelf/help-en.png)

The query finds different skills by name, description and stated purpose.

![Skill finder by task in DSH Web](screenshots/lx-skill-cue-shelf/en.png)

Up to 5,000 visible local summaries. All terms must match a name or the first 2,048 characters of a description or use case. At most six words and 128 characters. Single-edit spelling hints are limited to names. No body is opened by this plugin. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

匹配技能名称、说明与适用情形，支持按模型或用户入口过滤。输入名称或用途。加上 | user 或 | model 可按调用入口筛选。

在本地会话输入 `/lxfindskill help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxfindskill find table
```

![插件用法](screenshots/lx-skill-cue-shelf/help-zh-CN.png)

按任务词找到多个技能，并标出命中名称、说明还是适用情形。

![按用途找技能实装效果](screenshots/lx-skill-cue-shelf/zh-CN.png)

最多 5,000 条本地可见摘要。各词都需匹配名称、说明或适用情形。说明和适用情形各截取前 2,048 字符。查询最多 6 词、128 字符。近似拼写只查名称。本插件不读取技能正文。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.3.0-rc.5 · Synthetic local samples / 合成本地样例

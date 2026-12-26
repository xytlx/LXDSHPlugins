# LXSkillPackingList · Skill package check / 技能包完整性检查

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.1.0/lx-skill-packing-list-0.1.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-skill-packing-list/README.md) · [All plugins / 全部插件](../README.md)

## English

Check a SKILL.md file for missing metadata and local resources before installation. Select the skill in your local project. References are checked without executing scripts.

Send `/lxskill help` in a local session. Replace example inputs with your own.

```text
/lxskill check skill/SKILL.md
```

![Instructions in DSH Web](screenshots/lx-skill-packing-list/help-en.png)

A sample skill refers to an absent script. It also lacks required metadata.

![Skill package check in DSH Web](screenshots/lx-skill-packing-list/en.png)

Checks UTF-8 SKILL.md files up to 512 KiB, common name and description fields, and up to 80 literal local script or reference paths. Dynamic references and complete YAML semantics require separate review. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

对指定 SKILL.md 检查常见头部错误、相对引用和缺失脚本。指定项目中的 SKILL.md。只检查所引用的文件是否存在，不执行脚本。

在本地会话输入 `/lxskill help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxskill check skill/SKILL.md
```

![插件用法](screenshots/lx-skill-packing-list/help-zh-CN.png)

样例技能引用的脚本缺失，必填字段也不齐全。

![技能包完整性检查实装效果](screenshots/lx-skill-packing-list/zh-CN.png)

适用于不超过 512 KiB 的 UTF-8 SKILL.md。检查常用名称和描述字段以及最多 80 个明确列出的脚本或资料路径。动态引用和完整 YAML 语义需要另行核对。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.3.0-rc.5 · Synthetic local samples / 合成本地样例

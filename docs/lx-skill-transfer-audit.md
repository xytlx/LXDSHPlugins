# LXSkillTransferAudit · Skill migration review / 技能迁移复核包

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.0/lx-skill-transfer-audit-0.4.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-skill-transfer-audit/README.md) · [All plugins / 全部插件](../README.md)

## English

Review a skill migration for changed invocation controls, removed sections and resource links. Supply two SKILL.md files. Use the companion skill to turn the comparison into a manual acceptance checklist.

Send `/lxskillmove help` in a local session. Replace example inputs with your own.

```text
/lxskillmove compare old/SKILL.md | new/SKILL.md
```

![Instructions in DSH Web](screenshots/lx-skill-transfer-audit/help-en.png)

Check the policy before moving a local skill. A link change does not establish that a resource exists or may be redistributed.
In the DSH skill chooser, select lx-skill-transfer-audit to request the companion workflow. This optional action can send context to your configured model. The local check works independently.

A migration renames a skill, changes the invocation policy and removes a local resource link.

![Skill migration review in DSH Web](screenshots/lx-skill-transfer-audit/en.png)

Up to 1 MiB each. Simple YAML scalar headers and inline links. Linked resources are never opened. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

提供逐项迁移复核技能，配套比较两份 SKILL.md 的触发设置、章节和本地资源引用变化。提供两份 SKILL.md。可用随附技能把差异整理为人工验收清单。

在本地会话输入 `/lxskillmove help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxskillmove compare old/SKILL.md | new/SKILL.md
```

![插件用法](screenshots/lx-skill-transfer-audit/help-zh-CN.png)

迁移本地技能前核对调用权限。链接变化无法证明资源实际存在或允许再分发。
在 DSH 技能选择器中选择 lx-skill-transfer-audit 可调用随附流程。此可选操作可能把上下文发送给配置的模型。本地检查可独立使用。

迁移时更换技能名、改变调用权限并移除本地资源链接，均可逐项检查。

![技能迁移复核包实装效果](screenshots/lx-skill-transfer-audit/zh-CN.png)

每份限 1 MiB，检查简单 YAML 标量头和内联资源链接。不打开链接目标。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.4.0-rc.1 · Synthetic local samples / 合成本地样例

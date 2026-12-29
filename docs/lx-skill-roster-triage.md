# LXSkillRosterTriage · Skill roster triage / 技能清单故障隔离

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/lx-skill-roster-triage-0.5.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-skill-roster-triage/README.md) · [All plugins / 全部插件](../README.md)

## English

Find bad providers and Unicode breaks in a skill registry before sending a request. Use a sanitized registry and a known UTF-16 limit. Omit the limit if unknown. No skill scripts are run.

Send `/lxskilltriage help` in a local session. Replace example inputs with your own.

```text
/lxskilltriage demo
```

![Instructions in DSH Web](screenshots/lx-skill-roster-triage/help-en.png)

Find bad providers and Unicode breaks in a skill registry before sending a request.

![Skill roster triage in DSH Web](screenshots/lx-skill-roster-triage/en.png)

Use a sanitized registry and a known UTF-16 limit. Omit the limit if unknown. No skill scripts are run. Only language is saved.

## 简体中文

在请求前检查技能清单提供者、重复标识与截断造成的 Unicode 断裂，附手动排障技能。输入脱敏注册清单。仅在已知时填写 UTF-16 截断阈值。不会执行技能脚本。

在本地会话输入 `/lxskilltriage help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxskilltriage demo
```

![插件用法](screenshots/lx-skill-roster-triage/help-zh-CN.png)

在请求前检查技能清单提供者、重复标识与截断造成的 Unicode 断裂，附手动排障技能。

![技能清单故障隔离实装效果](screenshots/lx-skill-roster-triage/zh-CN.png)

输入脱敏注册清单。仅在已知时填写 UTF-16 截断阈值。不会执行技能脚本。仅保存语言。

Windows · DSH Web 0.4.0-rc.1 · Synthetic local samples / 合成本地样例

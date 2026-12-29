# LXProfileRoster · Profile selection audit / 配置启用清单核对

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-profile-roster-0.4.1.tgz) · [Full instructions / 安装与卸载](../packages/lx-profile-roster/README.md) · [All plugins / 全部插件](../README.md)

## English

Compare plugin selections, duplicate entries and relative order in sanitized profile copies. Enter one or two package.json copies from a profile. Separate two paths with |.

Send `/lxprofile help` in a local session. Replace example inputs with your own.

```text
/lxprofile compare profile-before.json | profile-now.json
```

![Instructions in DSH Web](screenshots/lx-profile-roster/help-en.png)

The same bundle appears twice in the old list, and the common entries changed order.

![Profile selection audit in DSH Web](screenshots/lx-profile-roster/en.png)

At most 1 MiB of UTF-8 JSON per file, 3,000 selections and 5,000 dependency names. Compare relative order of common names. A missing dependency can be normal for built-in bundles. This does not inspect the live DSH configuration. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

离线读取脱敏 profile 清单副本，核对启用项和依赖、重复选择及两版顺序变化。输入一份或两份已脱敏的配置清单路径。两份路径用 | 分隔。

在本地会话输入 `/lxprofile help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxprofile compare profile-before.json | profile-now.json
```

![插件用法](screenshots/lx-profile-roster/help-zh-CN.png)

旧清单中一个包重复出现，两份清单里共同项的顺序也变了。

![配置启用清单核对实装效果](screenshots/lx-profile-roster/zh-CN.png)

每份 UTF-8 JSON 最多 1 MiB、3,000 个选择和 5,000 个依赖名。按共同项比较相对顺序。内置包未列依赖也可能正常。本插件不读取运行中的 DSH 配置。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.4.0-rc.1 · Synthetic local samples / 合成本地样例

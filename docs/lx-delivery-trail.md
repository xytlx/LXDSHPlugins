# LXDeliveryTrail · Presented file history / 交付文件回溯

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.0/lx-delivery-trail-0.3.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-delivery-trail/README.md) · [All plugins / 全部插件](../README.md)

## English

Group recorded file deliveries and flag repeated and same-name paths. See the last recorded turn for each path. Only the filename appears in the result.

Send `/lxsent help` in a local session. Replace example inputs with your own.

```text
/lxsent list
```

![Instructions in DSH Web](screenshots/lx-delivery-trail/help-en.png)

Two folders contain a report with the same name. One path was presented twice.

![Presented file history in DSH Web](screenshots/lx-delivery-trail/en.png)

Only the last 2,048 events in this session, excluding an inherited prefix. Uses presented-file events, up to 5,000 entries. Compares recorded paths after normalizing slashes, without opening them. It cannot prove a download, a current file version or actual file identity. Long labels may be shortened. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

按宿主交付事件整理最近文件、重复交付次数和同名异路径提示。查看每条路径最近的交付回合，报告中只显示文件名。

在本地会话输入 `/lxsent help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxsent list
```

![插件用法](screenshots/lx-delivery-trail/help-zh-CN.png)

两个文件夹里有同名报告，其中一条路径被呈交了两次。

![交付文件回溯实装效果](screenshots/lx-delivery-trail/zh-CN.png)

限本会话最近 2,048 条事件，排除分支继承记录。读取文件呈交事件，最多 5,000 项。统一斜杠后按记录路径归并，不打开文件。不能证明下载成功、文件版本或文件实际身份。过长名称可能缩略。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.3.0-rc.5 · Synthetic local samples / 合成本地样例

# LXRestoreTrial · Backup restore trial / 升级前备份还原演练

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/lx-restore-trial-0.5.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-restore-trial/README.md) · [All plugins / 全部插件](../README.md)

## English

Compare two folders through a temporary restore and check every file by SHA-256. Choose original then backup folders. Confirm their locations independently. JSON compares manifests only. Plain files, no archives.

Send `/lxrestoretest help` in a local session. Replace example inputs with your own.

```text
/lxrestoretest demo
```

![Instructions in DSH Web](screenshots/lx-restore-trial/help-en.png)

Compare two folders through a temporary restore and check every file by SHA-256.

![Backup restore trial in DSH Web](screenshots/lx-restore-trial/en.png)

Choose original then backup folders. Confirm their locations independently. JSON compares manifests only. Plain files, no archives. Only language is saved.

## 简体中文

把备份试还原到浏览器临时区，逐文件核对相对路径及 SHA-256。依次选择原件、备份文件夹。请自行确认位置独立。JSON 只比较清单，文件夹须已解包。

在本地会话输入 `/lxrestoretest help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxrestoretest demo
```

![插件用法](screenshots/lx-restore-trial/help-zh-CN.png)

把备份试还原到浏览器临时区，逐文件核对相对路径及 SHA-256。

![升级前备份还原演练实装效果](screenshots/lx-restore-trial/zh-CN.png)

依次选择原件、备份文件夹。请自行确认位置独立。JSON 只比较清单，文件夹须已解包。仅保存语言。

Windows · DSH Web 0.4.0-rc.1 · Synthetic local samples / 合成本地样例

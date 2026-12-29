# LXMoveReconcile · Workspace move audit / 跨盘迁移防覆盖与对账

[Download / 下载 lx-move-reconcile-0.5.0.tgz](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/lx-move-reconcile-0.5.0.tgz)

Windows · DSH Web 0.3.0-rc.5 / 0.4.0-rc.1

Reconcile multiple source folders against a destination without overwriting anything.
Select two source folders and a destination or compare JSON file maps. Collisions and duplicate sources require manual review.

1. Install the original .tgz by absolute path in Plugins. Enable it and restart when prompted.
2. Open a local project and send /lxmovecheck help. Choose Try example, then Edit input to inspect the format. Clear before using your own data.
3. Load or paste the input below, modify values and run. Copy selected rows or export a new ZIP. Review every result before sharing.

Select two source folders and a destination or compare JSON file maps. Collisions and duplicate sources require manual review.

First use is English. Select English or 简体中文, or use /lxmovecheck zh-CN or /lxmovecheck en. Only language is retained by the plugin. DSH may save commands. File processing is local. No independent network calls or automatic changes to the source. If input fails, check types and limits. Disable and uninstall from Plugins to remove it. Previous downloads remain.

## 简体中文

多源目录合并前后核对目标，列出碰撞、差异与安全补件清单。选两个源目录和一个目标，或导入 JSON 文件清单。重名或同内容多来源需要人工裁决。

1. 插件页用原始 .tgz 绝对路径安装，启用后按提示重启。
2. 在本地项目会话发送 /lxmovecheck help，点「试用示例」和「编辑输入」了解格式。导入自己的文件前请清空示例。
3. 参照下方数据填入或导入内容，修改后运行。可复制条目或导出 ZIP，分享前检查内容。

选两个源目录和一个目标，或导入 JSON 文件清单。重名或同内容多来源需要人工裁决。

首启英文，可手动选择「简体中文」或 English。插件只记住语言，DSH 可能保留命令。文件在本地处理，不独立联网，不自动修改原件。遇错请核对字段和限制。在插件页停用并卸载，已下载文件保留。

## Example input / 输入示例

```json
{
  "sources": [
    {
      "root": "West",
      "files": {
        "A.png": "8a",
        "old.md": "b4",
        "data.csv": "30"
      }
    },
    {
      "root": "East",
      "files": {
        "a.png": "73",
        "new.csv": "99"
      }
    }
  ],
  "target": {
    "old.md": "b4",
    "data.csv": "5e"
  }
}
```

[MIT](LICENSE) · Independent community plugin / 独立社区插件

# LXRepoPointerWalk · Repository pointer review / 多仓工作树漏检与交付顺序

[Download / 下载 lx-repo-pointer-walk-0.5.0.tgz](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/lx-repo-pointer-walk-0.5.0.tgz)

Windows · DSH Web 0.3.0-rc.5 / 0.4.0-rc.1

Check submodule pointers and missing nested repositories before parent commits.
Enter an expected row per repository, with head from the new working tree or omit it if absent. Check remote availability separately.

1. Install the original .tgz by absolute path in Plugins. Enable it and restart when prompted.
2. Open a local project and send /lxrepopins help. Choose Try example, then Edit input to inspect the format. Clear before using your own data.
3. Load or paste the input below, modify values and run. Copy selected rows or export a new ZIP. Review every result before sharing.

Enter an expected row per repository, with head from the new working tree or omit it if absent. Check remote availability separately.

First use is English. Select English or 简体中文, or use /lxrepopins zh-CN or /lxrepopins en. Only language is retained by the plugin. DSH may save commands. File processing is local. No independent network calls or automatic changes to the source. If input fails, check types and limits. Disable and uninstall from Plugins to remove it. Previous downloads remain.

## 简体中文

按仓库层级核对子模块指针、未初始化项与缺失嵌套仓，导出交付次序。每个预期子仓一条记录，head 取自新工作树，缺失时省略。远端提交需另行检查。

1. 插件页用原始 .tgz 绝对路径安装，启用后按提示重启。
2. 在本地项目会话发送 /lxrepopins help，点「试用示例」和「编辑输入」了解格式。导入自己的文件前请清空示例。
3. 参照下方数据填入或导入内容，修改后运行。可复制条目或导出 ZIP，分享前检查内容。

每个预期子仓一条记录，head 取自新工作树，缺失时省略。远端提交需另行检查。

首启英文，可手动选择「简体中文」或 English。插件只记住语言，DSH 可能保留命令。文件在本地处理，不独立联网，不自动修改原件。遇错请核对字段和限制。在插件页停用并卸载，已下载文件保留。

## Example input / 输入示例

```json
{
  "repos": [
    {
      "path": "tools",
      "type": "submodule",
      "pointer": "55de"
    },
    {
      "path": "libs/data",
      "type": "submodule",
      "pointer": "af19",
      "head": "301c"
    },
    {
      "path": "vendor/lab",
      "type": "nested"
    }
  ]
}
```

[MIT](LICENSE) · Independent community plugin / 独立社区插件

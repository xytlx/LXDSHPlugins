# LXRepoPointerWalk · Repository pointer review / 多仓工作树漏检与交付顺序

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/lx-repo-pointer-walk-0.5.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-repo-pointer-walk/README.md) · [All plugins / 全部插件](../README.md)

## English

Check submodule pointers and missing nested repositories before parent commits. Enter an expected row per repository, with head from the new working tree or omit it if absent. Check remote availability separately.

Send `/lxrepopins help` in a local session. Replace example inputs with your own.

```text
/lxrepopins demo
```

![Instructions in DSH Web](screenshots/lx-repo-pointer-walk/help-en.png)

Check submodule pointers and missing nested repositories before parent commits.

![Repository pointer review in DSH Web](screenshots/lx-repo-pointer-walk/en.png)

Enter an expected row per repository, with head from the new working tree or omit it if absent. Check remote availability separately. Only language is saved.

## 简体中文

按仓库层级核对子模块指针、未初始化项与缺失嵌套仓，导出交付次序。每个预期子仓一条记录，head 取自新工作树，缺失时省略。远端提交需另行检查。

在本地会话输入 `/lxrepopins help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxrepopins demo
```

![插件用法](screenshots/lx-repo-pointer-walk/help-zh-CN.png)

按仓库层级核对子模块指针、未初始化项与缺失嵌套仓，导出交付次序。

![多仓工作树漏检与交付顺序实装效果](screenshots/lx-repo-pointer-walk/zh-CN.png)

每个预期子仓一条记录，head 取自新工作树，缺失时省略。远端提交需另行检查。仅保存语言。

Windows · DSH Web 0.4.0-rc.1 · Synthetic local samples / 合成本地样例

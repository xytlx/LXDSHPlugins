# LXBundleRuler · Plugin change report / 插件升级前后核对

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.0/lx-bundle-ruler-0.3.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-bundle-ruler/README.md) · [All plugins / 全部插件](../README.md)

## English

Compare installed plugin versions and enabled states with a baseline you save. Save the current list before an upgrade. Compare afterwards to find unexpected changes.

Send `/lxbundles help` in a local session. Replace example inputs with your own.

```text
/lxbundles check
/lxbundles save    # Save current versions
/lxbundles clear    # Clear baseline
```

![Instructions in DSH Web](screenshots/lx-bundle-ruler/help-en.png)

One plugin was disabled in the test profile after the baseline was saved.

![Plugin change report in DSH Web](screenshots/lx-bundle-ruler/en.png)

Save replaces the previous baseline for this DSH profile. Clear deletes the baseline. This plugin neither installs nor rolls back other plugins. Non-semantic versions are marked changed without guessing a direction. A saved baseline contains only package names, versions and enabled flags. Clear it before uninstalling if you do not wish to keep it.

## 简体中文

保存当前插件名、版本和启用状态，经明确操作与现况比对。升级前保存当前版本，升级后核对新增、移除、降级和启用变化。

在本地会话输入 `/lxbundles help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxbundles check
/lxbundles save    # 保存当前版本
/lxbundles clear    # 清除基线
```

![插件用法](screenshots/lx-bundle-ruler/help-zh-CN.png)

保存基线后，在测试配置中停用了一款插件。

![插件升级前后核对实装效果](screenshots/lx-bundle-ruler/zh-CN.png)

保存会替换当前配置的旧基线，清除会删除基线。不会安装、更新或回滚其他插件。非标准版本只报告变化，不猜测升降方向。基线只含包名、版本和启用状态。如不需保留，请先清除再卸载。

Windows · DSH Web 0.3.0-rc.5 · Synthetic local samples / 合成本地样例

# LXBundleEnvelope · Plugin archive inspection / 插件归档预检

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-bundle-envelope-0.4.1.tgz) · [Full instructions / 安装与卸载](../packages/lx-bundle-envelope/README.md) · [All plugins / 全部插件](../README.md)

## English

Inspect a local plugin archive for missing DSH entries and declared build or install scripts. Use a local copy. The check inspects headers and package.json without extracting files to disk.

Send `/lxarchive help` in a local session. Replace example inputs with your own.

```text
/lxarchive inspect extension.tgz
```

![Instructions in DSH Web](screenshots/lx-bundle-envelope/help-en.png)

An actual package has a patch, a Host module and a Web client entry.

![Plugin archive inspection in DSH Web](screenshots/lx-bundle-envelope/en.png)

For standard npm USTAR archives up to 8 MiB compressed and 24 MiB expanded. Up to 2,400 entries and a 256 KiB manifest. Rejects links, special headers, unsafe or duplicate paths. Checks simple exports and the declared patch only. It cannot assess dependency behavior, the patch contents, signatures or compatibility. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

不解包到磁盘，核对本地 tgz 的清单、补丁、客户端入口及构建脚本声明。请使用项目内副本。只查归档头和 package.json，不把被检包解压到磁盘。

在本地会话输入 `/lxarchive help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxarchive inspect extension.tgz
```

![插件用法](screenshots/lx-bundle-envelope/help-zh-CN.png)

被检的实际插件包中，补丁、宿主模块和 Web 入口均存在。

![插件归档预检实装效果](screenshots/lx-bundle-envelope/zh-CN.png)

支持标准 npm USTAR 包，压缩后最多 8 MiB，展开最多 24 MiB、2,400 项，清单最大 256 KiB。拒绝链接、特殊头、越界及重复路径。核对常用导出与声明补丁，不检查依赖行为、补丁语义、签名或兼容性。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.4.0-rc.1 · Synthetic local samples / 合成本地样例

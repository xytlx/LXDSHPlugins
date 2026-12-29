# LXDSHPlugins · Add a plugin source / 添加插件索引源

[简体中文](#简体中文) · [125 guides and screenshots / 逐款图文](https://github.com/xytlx/LXDSHPlugins/blob/v0.6.0/README.zh-CN.md) · [Release files / 下载](https://github.com/xytlx/LXDSHPlugins/releases/tag/v0.6.0)

```text
https://raw.githubusercontent.com/xytlx/LXDSHPlugins/market/index.json
```

## English

This optional index is maintained by xytlx for DSH Web **0.3.0-rc.5 and 0.4.0-rc.1**. It lists 125 independent plugins in 16 categories. It is separate from the community catalogue. Only add sources you trust. A plugin runs with your local permissions when enabled.

1. Open **Plugins**. In 0.4.0-rc.1 select **Custom plugin indexes** under **Experimental** to open its details. In 0.3.0-rc.5 find the same setting under **Experimental plugins**. Turn it on. Go to **Discover** and choose **Add index source**. If a source already exists, open the index menu and choose **Manage index sources**.
2. Paste the URL above into **Source address** and choose **Add**. Select **LXDSHPlugins · xytlx**. Enter `/lxread` in the search box and choose **Install** for **Long text reader**.
3. Confirm the repository, revision and folder against the table below. Select **Install**, then **Enable now**. Follow any restart prompt.
4. In a local project, send `/lxread help`. Enter the relative path of a non-sensitive UTF-8 file and choose **Open**. Try **Next segment** on a long line. Each plugin starts in English and remembers a manual change to Simplified Chinese when storage is available.

The index uses Git source folders. You need network access to GitHub, a working Git installation and a compatible profile. For a manual install, download one `.tgz` and the [release checksums](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/SHA256SUMS.txt), verify the file and install it by absolute path on the Plugins page. Keep that file in place. Skip packages you already have at the same version.

Remove the index from **Manage index sources**. To remove a plugin, open its settings in **Plugins**, disable it and uninstall it. Removing the index alone leaves installations in place. Local preferences or chat records can remain. Avoid sensitive files and messages because results can appear in your session and model context.

## 简体中文

这个可选索引由 xytlx 维护，面向 **DSH Web 0.3.0-rc.5 和 0.4.0-rc.1**，共 16 个分类、125 个可单独安装的插件。它与社区目录分别维护。只添加可信来源，启用后的插件使用本机权限运行。

1. 打开「插件」。0.4.0-rc.1 在「实验性」下点「自定义插件索引」，进入详情页打开开关。0.3.0-rc.5 在「实验性插件」中开启同名开关。切到「发现」，点「添加索引源」。已有其他源时，打开索引菜单，选择「管理索引源」。
2. 将页首地址粘贴到「源地址」，点「添加」，选择「LXDSHPlugins · xytlx」。搜索 `/lxread` 或「超长文本续读」，点该条目的「安装」。
3. 对照下表核实仓库、提交和目录，确认安装。完成后点「立即启用」。如宿主提示重启，按提示操作。
4. 在本地项目会话里发送 `/lxread help`，在面板上选择「简体中文」。输入非敏感 UTF-8 文件的相对路径，点「打开」。遇到超长行时，点「下一段」继续。插件首次显示英文，存储可用时会记住手动选择。

通过此索引安装需要可用的 Git、兼容的 DSH 配置和 GitHub 网络连接。如无法访问，可从[发行页](https://github.com/xytlx/LXDSHPlugins/releases/tag/v0.5.0)下载所需的单个 `.tgz`，按同页的 `SHA256SUMS.txt` 校验后，在插件页用绝对路径安装，保留原文件及其位置。已经安装同版本时无需重复安装。

在「管理索引源」中可移除本索引。已装插件仍会保留，如需卸载，请在「我的」或「已安装」中先停用再卸载。偏好和会话历史可能保留。结果可能进入会话和模型上下文，请避开敏感文件及消息。

## Source checks / 核对安装来源

| Field / 字段 | Expected / 预期 |
| --- | --- |
| Repository / 仓库 | `https://github.com/xytlx/LXDSHPlugins` |
| 121–125 | [443ead3ba0d9dfb2a9212ca415ef17b5f758764b](https://github.com/xytlx/LXDSHPlugins/commit/443ead3ba0d9dfb2a9212ca415ef17b5f758764b) |
| 101–120 | [493e5d857a11062ba3577431b007ece188e06fe8](https://github.com/xytlx/LXDSHPlugins/commit/493e5d857a11062ba3577431b007ece188e06fe8) |
| 01–100 | [`8f6a19d6c2f51ab805d966bade85619b7a27fd99`](https://github.com/xytlx/LXDSHPlugins/commit/8f6a19d6c2f51ab805d966bade85619b7a27fd99) |
| Directory / 目录 | `packages/<plugin-name>` · `packages/lx-byte-selvedge` for `/lxread` |
| Package versions / 包版本 | 01–100 · `0.4.1` / 101–120 · `0.5.0` / 121–125 · `0.6.0` |
| Index SHA-256 / 索引校验值 | `e259220d5abd6496d61a485128f82d0a870f709df5885bbbffc01e700ae49892` |

[Source files and examples / 源码与示例](https://github.com/xytlx/LXDSHPlugins/tree/v0.5.0/examples) · [0.4.0-rc.1 index guide / 新版索引说明](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.4.0-rc.1/docs/user/guide/plugin-market.zh.md) · [0.3.0-rc.5 index guide / 旧版索引说明](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.5/docs/user/guide/plugin-market.zh.md) · [MIT](LICENSE)

[01–100 · 0.4.1](https://github.com/xytlx/LXDSHPlugins/releases/tag/v0.4.1) · [101–120 · 0.5.0](https://github.com/xytlx/LXDSHPlugins/releases/tag/v0.5.0)

[121–125 · 0.6.0](https://github.com/xytlx/LXDSHPlugins/releases/tag/v0.6.0) · Windows DSH Web 0.3.0-rc.5 / 0.4.0-rc.1 / 0.4.0-rc.2 / 0.4.1-alpha.1

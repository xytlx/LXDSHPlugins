# LXDSHPlugins

Independent, separately installable plugins for DeepSeek Harness. The workspace root is a source collection. Install the individual package that matches your Host.

| Package | Purpose | Verified Host |
|---|---|---|
| [LXByteSelvedge](packages/lx-byte-selvedge/README.md) | Read a single long UTF-8 line in bounded segments. Resume where the previous segment ended. | Windows · DSH Web 0.3.0-rc.5 |

[Screenshots / 操作截图](docs/lx-byte-selvedge.md)

## Two-command demo

Install the [reader](packages/lx-byte-selvedge/README.md) and open this repository as a local DSH project. Run `/lxread open examples/long-line.json`, then `/lxread next`. The second segment starts with “🧭 续读成功 · END”. The marker spans the default byte boundary in the [synthetic sample](examples/long-line.json).

## Development

After a change to the shared Web view, run `node tooling/build.js` at the root before testing or packing. The client uses the React runtime supplied by the Host.

Use Node 24 and pnpm 11.28.5. From the root run `node --test`. To package the reader, run `pnpm pack --pack-destination ../../dist` from `packages/lx-byte-selvedge` after creating `dist` in the repository root. The Host supplies shared modules. No post-install script is required.

The source and original artwork are available under the [MIT license](LICENSE). See [rights and dependencies](RIGHTS.md). This community project is independent of DeepSeek.

## 简体中文

安装下列插件后，把本仓库作为本地项目打开。先输入 `/lxread open examples/long-line.json`，再输入 `/lxread next`。第二段开头应完整显示“🧭 续读成功 · END”。[示例文件](examples/long-line.json)采用合成数据，特意将四字节字符放在默认分段边界上。

这里集中维护互相独立的 DeepSeek Harness 插件。请安装所需的单个插件包。首款 [LXByteSelvedge 超长文本续读](packages/lx-byte-selvedge/README.md#简体中文) 能在一行内部继续读取，适合压缩后的 JSON、长日志和数据记录。

在仓库根目录使用 Node 24 执行 `node --test`。创建根目录 `dist` 后，在 `packages/lx-byte-selvedge` 下使用 pnpm 11.28.5 执行 `pnpm pack --pack-destination ../../dist`。共享模块由宿主提供。本项目为独立社区开发，与 DeepSeek 无隶属或背书关系。

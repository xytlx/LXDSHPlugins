# Test notes · v0.3.0

[简体中文](#简体中文) · [Upgrade and rollback](upgrade.md) · [Sample files](../examples/README.md) · [Previous release tests](https://github.com/xytlx/LXDSHPlugins/blob/v0.2.0/docs/testing.md)

All 60 packages use version **0.3.0**. We installed the same 60 archives on both DSH versions, with one fresh Web profile per plugin and a separate profile for the full set. Each run recorded the package digest.

| Windows Web check | DSH 0.3.0-rc.5 | DSH 0.4.0-rc.1 |
| --- | ---: | ---: |
| Individual installations | 60 | 60 |
| Individual panel assertions | 840 | 840 |
| All 60 together, restart, disable, re-enable and remove | 1,433 | 1,435 |
| All 60 together in Chrome | 840 | 840 |
| Working directory and host selection | 8 | 18 |
| Automated accessibility scans of panels in both languages | 240 | 240 |

Counts after the first row are checks or scans, including repeated checks across profiles. They do not count users. The integration suite used the published DSH CLI for each version. Browser tests used Chrome 158 with the older CLI and with the Web server bundled in the newer Windows desktop app.

- **Upgrade and rollback.** On DSH 0.3.0-rc.5 we installed all 60 original archives from the previous collection, saved language choices and a version baseline, upgraded in place, reinstalled the previous packages and removed everything. All 1,055 checks passed, including changes in all 60 versions and 15 real walkthroughs. In a separate three-package CLI test the reader and copy comparison stayed disabled after replacement. The job check stayed enabled. To go back to an older DSH host, use a separate backup of the profile.
- **Files and sessions.** The 31 file tools covered native and programmatic calls, permission denials and Windows junctions. The built-in reader remained available. On the newer Host we also tested two roots, an offline simulated nonlocal selection, and recovery on switching back. The reader, link checker and both skill lookups rejected local fallback. Background jobs stayed in their own sessions. A foreground job appeared only after detaching.
- **Interface.** We exercised commands, help, results, keyboard controls and both languages. Automated scans have limits. The offline catalog also passed a separate check in Chrome 158 and Edge 159, with all 60 commands and 240 image renders per browser. Panel captures use synthetic input. Earlier captures keep their original version labels.
- **Build.** Node.js 24 and pnpm 11.28.5. All 212 source tests passed. We checked the 152 Host version constraints against ten versions each. Only the two listed releases are supported.

## Reproduce a basic check

1. From the source root run `node tooling/build.js`, `node --test` and `node tooling/catalog.js`. Run `pnpm pack --pack-destination ../../dist` in the chosen package directory. Or verify a [download](https://github.com/xytlx/LXDSHPlugins/releases/tag/v0.3.0) against its SHA-256 manifest.
2. In an isolated DSH Web profile open the source folder as a local project. Install the intact archive as described in the plugin README and keep it in place.
3. Try its help command, switch languages and run a [sample](../examples/README.md). Correct an invalid input, restart and verify the selected language. Disable the plugin, remove it and check that its command disappears. Preferences and chat history may remain.

The source tests are self-contained. Integration used a separate local test harness and synthetic sessions. Final runs recorded no model calls. Coverage excludes the native desktop shell UI, macOS, Linux, other DSH versions, live remote workspaces, commercial models and arbitrary third-party combinations. Use only non-sensitive data you are allowed to process.

## 简体中文

本次 60 款插件的包版本统一为 **0.3.0**。同一批安装包在两个宿主上分别实装，逐包记录摘要。每款单装各用一个全新的 Web 配置，另用独立配置测试 60 款共装。

| Windows Web 检查 | DSH 0.3.0-rc.5 | DSH 0.4.0-rc.1 |
| --- | ---: | ---: |
| 单独安装的插件数 | 60 | 60 |
| 单装界面断言 | 840 | 840 |
| 共装、重启、停用、恢复与卸载 | 1,433 | 1,435 |
| 共装后在 Chrome 中的交互断言 | 840 | 840 |
| 切换工作目录与主机选择 | 8 | 18 |
| 中英文面板自动无障碍扫描 | 240 | 240 |

首行以下均为检查项或扫描次数，含不同配置下的重复验证。集成测试使用两个版本公开发行的 DSH CLI。浏览器使用 Chrome 158，旧版由 CLI 启动 Web，新版由 Windows 桌面发行版内置服务启动 Web。

- **升级与回退**　在旧宿主装入上一版合集的全部 60 份原包，选择语言并保存版本基线，依次升级、装回原包、全部卸载。1,055 项检查通过，含 60 个版本变化和 15 个公开示例。另用 3 个包测试命令行覆盖安装，已停用的续读和复制断点定位仍保持停用，后台任务检查仍处于启用状态。若要回退 DSH 宿主，请使用独立保存的旧配置备份。
- **文件和会话**　31 个文件工具都验证了原生调用、程序化调用、权限拒绝及 Windows 目录联接。内置读取工具仍可用。新版还测试了双根目录、离线模拟的非本地主机选择和切回本地。续读、链接核对和两个技能查询不会误用本地文件。后台作业按会话区分，前台作业转入后台后才出现。
- **界面**　检查命令、帮助、结果、键盘和双语。自动扫描有覆盖局限。离线图文目录在 Chrome 158 和 Edge 159 上分别核对 60 条命令及 240 次图片显示。截图只用合成输入，沿用的实拍保留原宿主标注。
- **构建**　使用 Node.js 24 和 pnpm 11.28.5。212 项源码测试通过。152 个版本约束分别用 10 个版本核对，仅支持表中两版。

### 自行复验

1. 在源码根目录依次运行 `node tooling/build.js`、`node --test`、`node tooling/catalog.js`。在要试用的子包目录运行 `pnpm pack --pack-destination ../../dist`。也可对照 SHA-256 清单校验[已发布的安装包](https://github.com/xytlx/LXDSHPlugins/releases/tag/v0.3.0)。
2. 在隔离的 DSH Web 配置中，将源码目录作为本地项目打开。按插件说明安装完整压缩包并保留原文件。
3. 发送帮助命令，切换语言，运行[公开示例](../examples/README.md)。输入错误值后改正，重启确认语言。停用、移除后检查命令消失。历史消息与偏好可能保留。

源码测试可以单独运行。实装验证使用独立的本地测试程序和合成会话，最终用例没有调用模型。未测桌面外壳交互、macOS、Linux、其他 DSH 版本、真实远程环境、商业模型或任意第三方插件组合。请使用有权处理的非敏感数据。

[更新步骤和回退限制](upgrade.md) · [上版测试记录](https://github.com/xytlx/LXDSHPlugins/blob/v0.2.0/docs/testing.md)

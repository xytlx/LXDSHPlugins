# Test notes · v0.1.0

## Environment

The installation target was **DeepSeek Harness 0.3.0-rc.5**, using the CLI bundled with the Windows desktop build and a temporary Web profile. Browser checks drove Chrome 158 against the local DSH Web service. The separate offline catalog was checked in Chrome 158 and Edge 159. Packaging used Node 24 and pnpm 11.28.5.

## Checks

- `node --test` runs the source-level tests without installing DSH. They cover the reader, business rules, package boundaries, language persistence and fallback, file access checks, the Web panel and public documentation. All 88 tests passed.
- Each plugin was packed and installed separately using the matching Host. The package contents were compared with their source files. Each command was exercised from the Web composer and the result inspected in English and Simplified Chinese. The screenshots use synthetic local data.
- The same 20 archives were installed together in a disposable profile. The lifecycle check exercised startup, restart, disabling, re-enabling and removal. It also checked for duplicate names, language persistence and a return to the original package and bundle selection after removal.
- In the populated test, two separate sessions were used to check job ownership. The Host token meter was exercised with one synthetic user message and two tool results. The manual receipt was checked independently from an agent call, including a same-size file replacement. Enabling, disabling and reading status in these checks affected only temporary profiles.
- The reader reconstructed a single-line 32,104-byte UTF-8 file in 17 segments during integration testing. Agent file tools were checked in native and programmatic sessions, including denial by a Host guard. The slide comparison used two local two-slide PPTX fixtures with identical text and an altered position and font size. The time preview was checked against the Host's time library at a daylight-saving gap and overlap.
- Web scenarios used a local test provider. No paid model was required. A development test with a synthetic background job exercised DSH's own completion wake-up path. The test harness blocked the model request and isolated the test job. The final installation and browser checks made no model requests.

## Reproduce a basic check

1. Build from a clean source checkout with `node tooling/build.js`, `node --test` and `node tooling/catalog.js`. Pack a single package from its own folder using `pnpm pack --pack-destination ../../dist`.
2. Use an isolated DSH Web profile and a non-sensitive local workspace. Check that the archive name matches the plugin you chose. Install the intact archive following its package README.
3. Send the help command from the [index](../README.md), switch languages, use a small input and compare with the screenshots. Check an invalid input, then a corrected input. Restart the profile and check the selected language.
4. For a file tool, verify that a path outside the workspace and a disabled tool cannot yield file contents. Disable and remove the plugin and restart when requested. Confirm its command is gone.

The repository contains the source tests. The Host integration runs used an external local test harness and are not repeated by `node --test`. No user profile, credential, application runtime or third-party test document is distributed.

## Limits

The Windows Web profile was exercised. Other DSH versions, macOS, Linux, the packaged native shell UI, remote workspaces, different provider services and arbitrary third-party combinations were not verified. Host policy can still deny tool access. The panel screenshots establish the behavior of these examples, not the integrity of every possible input. This is the first public release, with no previous public version for upgrade or rollback testing.

## 简体中文

本次在 Windows 桌面版自带的 DSH **0.3.0-rc.5** 命令行与隔离 Web 配置中实装。插件界面用 Chrome 158 操作，离线目录另在 Chrome 158、Edge 159 断网验证。

- 源码自动化测试共 88 项，覆盖业务规则、访问边界、语言回退、界面交互、跨包一致性及公开文档。逐个核对归档成员、许可、版本与源码。
- 分别把 20 款安装到临时配置。实际操作中英文界面，使用合成样例截图。随后将 20 个安装包共装，检查首次启动、重启、停用、恢复和卸载。卸载后核对基础依赖与启用列表恢复。
- 续读测试把 32,104 字节的单行文本分为 17 段，拼接后与原始字节一致。文件工具覆盖原生、程序化会话和宿主拒绝场景。手动交付清单与助手查询隔离，验证同大小文件替换。
- 作业测试使用两个独立会话。上下文测试包含一条合成用户消息和两条工具结果。幻灯片样例有两页，第二页文字不变，位置和字号改变。时间预演核对了夏令时跳时和重复时刻。
- 开发中主动结束合成作业时，DSH 的作业完成通知曾触发唤醒，测试程序在发出请求前拦截，随后隔离测试作业。最终安装与浏览器验收没有发起模型请求。

复测时先在源码根目录运行 `node tooling/build.js`、`node --test`、`node tooling/catalog.js`，再进入所需插件目录执行 `pnpm pack --pack-destination ../../dist`。按单款说明在隔离环境安装，通过[命令索引](../README.md)打开面板，检查双语、异常恢复与重启记忆。卸载后确认命令已消失。仓库内的单元测试不包含单独运行的本地宿主验收环境。

未验证其他 DSH 版本、macOS、Linux、原生桌面外壳、远程工作区、商业模型及任意第三方组合。首发没有旧公开版本可实测升级回退。截图只反映所列样例。请优先使用非敏感的本地副本试用。

# Test notes · v0.4.0

[简体中文](#简体中文) · [Upgrade and rollback](upgrade.md) · [Examples for 61–100](../examples/third/README.md) · [Previous tests](https://github.com/xytlx/LXDSHPlugins/blob/v0.3.0/docs/testing.md)

The collection adds 40 plugins. The first 60 archives match the SHA-256 digests from v0.3.0. Each of the 100 archives ran on both supported DSH versions. Each installation used a temporary Windows profile. We matched the profile results to the digest of the archive under test.

| DSH Web on Windows | 0.3.0-rc.5 | 0.4.0-rc.1 |
| --- | ---: | ---: |
| Fresh profiles with one plugin each | 100 | 100 |
| Panel checks across those profiles | 1,567 | 1,567 |
| Host checks while adding and removing the new set | 3,170 | 3,172 |
| Panel checks with all 100 installed together | 1,567 | 1,567 |
| Automated accessibility scans in both languages, alone and together | 400 | 400 |
| Documented commands checked in English and Simplified Chinese | 24 × 2 | 24 × 2 |

Rows count repeated checks or scans across runs, including successful rejection of invalid input. To try a documented command, open [the example folder](../examples/third/README.md) as the local project, install the matching plugin and compare the first line of its report with the table. The example files stayed unchanged during these runs.

- **Expansion and rollback.** We started with 60 plugins, saved preferences, added 40, restarted, disabled and re-enabled the plugins, removed the additions, checked the original 60 again, then removed the rest. We checked command and tool discovery, permissions and Windows junctions where relevant. DSH loaded the six new skill packs in both languages.
- **Panels.** Chrome 158 connected to the published 0.3 CLI and the Web server bundled with the 0.4 Windows app. The tests covered results, input errors, help, language switching and keyboard dismissal. The dashboards also covered filters, empty results and copying the filtered report. Automated scans found no violations in the tested panels. The scanner could not decide all color contrast cases. We sampled text and background colors in the light theme. Other themes and assistive technology require separate checks.
- **Offline guide.** Chrome 158 and Edge 159 each rendered 400 images, checked all 100 command examples and ran offline without network requests. The [source checks](../README.md) run with Node.js 24 and pnpm 11.28.5 via `pnpm check`. Integration checks require separate DSH installations.
- **Limits.** The examples used synthetic files, recorded test events and simulated schedule data. No model requests were made. The tests did not run real scheduled jobs or remote development environments. Native window controls, other DSH builds, macOS and Linux are outside this test matrix.

## 简体中文

合集新增 40 款插件。前 60 个安装包与 v0.3.0 对应文件的 SHA-256 完全一致。两个宿主使用同一批 100 个包，均在 Windows 临时配置下运行。每次实装均记录对应安装包的摘要。

| Windows 上的 DSH Web | 0.3.0-rc.5 | 0.4.0-rc.1 |
| --- | ---: | ---: |
| 每款插件独立安装的配置数 | 100 | 100 |
| 单装面板检查 | 1,567 | 1,567 |
| 扩充、重启、恢复和移除过程的宿主检查 | 3,170 | 3,172 |
| 100 款共装后的面板检查 | 1,567 | 1,567 |
| 单装与共装的双语无障碍自动扫描 | 400 | 400 |
| 中英文逐条核对公开示例命令 | 24 × 2 | 24 × 2 |

表内检查次数包括跨配置重复验证和正确拒绝无效输入。复现时，请把[示例目录](../examples/third/README.md)作为本地项目打开，安装对应插件，再将报告首行与示例表对照。测试前后的示例文件内容一致。

- **扩充和恢复**　先装 60 款并保存偏好，再加装 40 款，重启、禁用、重新启用。移除新增插件后，复核原来的 60 款，最后全部卸载。检查了命令和工具注册、适用的权限拒绝及 Windows 目录联接。6 个新增技能包均在宿主中完成双语加载。
- **面板**　Chrome 158 分别连接旧版命令行工具和新版 Windows 客户端自带的 Web 服务。测试覆盖结果、错误提示、帮助、语言切换和键盘关闭。仪表盘另测筛选、空结果及复制筛选报告。所测面板未发现自动扫描违规项。扫描器不能判断所有颜色对比度，另对浅色主题的正文和背景色作了抽样核对。其他主题和辅助技术仍需单独验证。
- **离线目录**　Chrome 158、Edge 159 各加载 400 张图片并检查 100 条命令，离线使用时未发出网络请求。源码检查使用 Node.js 24 和 pnpm 11.28.5 运行 `pnpm check`。宿主实装需要独立的 DSH 环境。
- **边界**　文件、会话事件和计划记录使用测试数据，模型调用为零。未运行真实定时任务或远程开发环境。未覆盖原生窗口操作、其他 DSH 版本、macOS 和 Linux。

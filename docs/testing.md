# Test notes · v0.5.0

[简体中文](#第四轮) · [Gallery and downloads](../README.md) · [Previous 100 packages](https://github.com/xytlx/LXDSHPlugins/releases/tag/v0.4.1)

The fourth round adds 20 independently installable packages. Packages 01–100 keep their original 0.4.1 archives. Windows validation uses isolated DSH Web 0.3.0-rc.5 and 0.4.0-rc.1 profiles with the same 20 tarballs on each Host. The 308 repository tests cover both the new tools and earlier packages.

- Each Host ran 262 Web checks in Chrome. They include English first launch, manual language selection, synthetic input imports, reports, clipboard requests with a test sink, ZIP downloads and recovery from empty input. A synthetic 8,000-pixel-high image produced three masked crops and one masked overview. Screenshots show local examples.
- Local Node.js 24 checks used separate source and backup volumes. Eight files matched, one was missing and one differed. All ten matched after correction. Same-directory and junction inputs were rejected. The compressed-log reader recovered 99 of 100 synthetic lines and rejected an incomplete compressed frame.
- The commands use the built-in example only. Actual selected data stays in the client. Measurements and verdicts depend on the supplied inputs. No live account monitoring, automated retry, Git write, installation or background job is involved. Review results before using them. The restore companion requires trusted quiescent input and a separate empty scratch directory.
- These tests cover Windows Web profiles. They do not establish support on other operating systems, additional host versions or real provider accounts. No private conversations or cloud endpoints were required.

## 第四轮

101 至 120 款各自打包，前 100 款保留 0.4.1。Windows 下分别在隔离的 DSH Web 0.3.0-rc.5 和 0.4.0-rc.1 上验证。仓库测试 308 项，每版宿主在 Chrome 验证 262 项交互，覆盖语言、导入、复制请求、导出和错误恢复。截图使用合成输入。8000 像素长图导出 3 张局部与 1 张概览，逐图检查遮挡。

跨卷还原演练中 8 个文件相符、1 个缺失、1 个内容不同，补齐后 10 个全部相符。同目录及目录联接均被拒绝。压缩日志样例恢复了 99 条正文，拒绝压缩帧截断的文件。只在可信的静止副本上演练。

命令演示仅用内置样本。个人数据通过面板主动选择。统计只反映输入证据，不监控在线账户，不自动补跑、写入 Git 或修改宿主配置。需人工核对输出。未验证其他操作系统、宿主版本或真实在线服务。

---

## Previous verification · v0.4.1

[简体中文](#简体中文) · [Upgrade and rollback](upgrade.md) · [Examples](../examples/README.md) · [More examples](../examples/third/README.md)

## Scope

We tested the same 100 packaged plugins in isolated Windows profiles with DSH Web 0.3.0-rc.5 and the Desktop distribution of 0.4.0-rc.1. The UI was exercised in Chrome. The offline gallery was also tested in Edge. No model service or personal profile was used.

- 277 source tests cover command handling, file boundaries, event summaries, reports, copy controls, language switching and packaging. The generated clients use the same input-method guard across all three panel designs.
- Each Host loaded all 100 previous packages. We upgraded to 0.4.1, checked commands and available tools, restarted, disabled and re-enabled plugins, returned to the previous builds and removed them. The previous collection contains 60 builds of 0.3.0 and 40 of 0.4.0.
- Each Host passed 1,701 browser checks with synthetic input. These include both languages, text-only clipboard writes to a test clipboard, keyboard dismissal, input-method composition events, errors and recovery. This checks browser event handling. Native clipboard permissions and specific IME software can vary.
- The reader test checks a four-byte character across the first segment boundary. The sample's last 37 bytes include that character. Dashboard tests separate missing values from zero and compare observations within a unit.
- Each archive has its own manifest, license and sources. Shared-host tests do not cover every possible third-party plugin combination. Measurements are examples, and display samples are synthetic. Historical data may be incomplete. We have not verified other DSH versions, macOS, Linux or remote workspaces.

## 简体中文

在 Windows 临时配置内，对 DSH Web 0.3.0-rc.5 和 Desktop 自带的 0.4.0-rc.1 使用同一批 100 个安装包。插件面板用 Chrome 验证，离线目录另用 Edge 复验。全程使用合成样例，不接入真实模型服务或用户日常配置。

- 277 项源码测试覆盖命令处理、文件边界、事件统计、报告、复制、语言与打包。
- 每版宿主均先安装上版合集的 100 个包，再升级到 0.4.1。检查命令与工具、重启、停用、重新启用、回退和卸载。上版合集的前 60 款为 0.3.0，其余 40 款为 0.4.0。
- 两版宿主各完成 1,701 项浏览器检查，覆盖双语、输入法组字事件、键盘、复制、异常提示和恢复。复制通过测试剪贴板核对写入内容，系统实际权限及不同输入法仍可能有差异。
- 续读样例验证字节 4095 处的四字节字符，最后一段长 37 字节。仪表盘按相同单位计算条形长度，零和缺测分开。
- 已核对各包文件、许可和摘要。共装测试未覆盖所有第三方插件组合。截图为合成样例，历史数据可能不完整。未验证其他 DSH 版本、macOS、Linux 或远程工作区。

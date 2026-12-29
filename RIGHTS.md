# Rights and dependencies

This repository distributes original source, writing, fixtures, screenshots and vector artwork under the [MIT license](LICENSE). Screenshots are captures of the plugin panels using synthetic examples. The offline guide embeds those panels and the project's icons. No third-party plugin, launcher, font, application logo or model weights are included.

- [DeepSeek Harness, dsh-v0.3.0-rc.5](https://github.com/deepseek-ai/deepseek-harness/tree/dsh-v0.3.0-rc.5) and [dsh-v0.4.0-rc.1](https://github.com/deepseek-ai/deepseek-harness/tree/dsh-v0.4.0-rc.1) are the two Host targets. Both use the MIT license ([0.4.0-rc.1 license](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.4.0-rc.1/LICENSE)). The earlier [source license](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.5/LICENSE) is MIT. The plugins use Host services and Web extension points. Depending on the plugin, the Host supplies `@deepseek-ai/dsh-tools`, `@deepseek-ai/dsh-storage-domain`, `@deepseek-ai/dsh-util-time` and the conversation and command UI modules.
- The Web view uses the Host's [React](https://github.com/react/react/blob/main/LICENSE) runtime. The optional preference store uses [Zod](https://github.com/colinhacks/zod/blob/main/LICENSE). Both libraries use the MIT license. No copies are bundled.
- The archive files contain the code of the selected plugin and its own metadata, documentation, icon, translations and license. Node.js, pnpm and development test utilities are excluded. Source builds use built-in Node modules. Runtime dependencies are supplied by the Host.
- Product names identify compatibility. The project is independently maintained and does not claim endorsement. Use only files you have permission to process or share. When reporting problems, prefer synthetic data and avoid sending private documents, logs, provider addresses or credentials.

- The document, Markdown, archive and Git readers are project code. The archive readers use Node's built-in compression functions. The distribution includes no Microsoft Office files, Git executable, third-party images or bundled CLI. Market artwork and preview images live in the repository, outside the installation tarballs.
- Plug-ins do not start network requests of their own. Download and manual links open GitHub when selected. The Web panels can copy a displayed report or text segment after a user action. They do not read the clipboard.

- The six guided skills, local comparison routines, test reports, patch examples and walkthroughs in round three are written for this collection. The previews use generated files and simulated session data. References to Git, CODEOWNERS, Markdown, JUnit XML and Office formats describe the inputs understood by individual plugins. See their guides for the supported subsets.

## 权利与依赖

本仓库原创源码、文案、合成样例、界面截图及矢量图标采用 [MIT 许可](LICENSE)。截图来自使用合成输入的本项目插件面板。离线目录内嵌这些截图和原创图标。

本项目使用 DSH 宿主提供的工具、存储、时间与界面接口。依插件功能使用宿主已有的 React 和 Zod，不随包分发相应库。安装包包含对应插件自身的运行代码、元数据、说明、图标、语言文件和许可，不分发 DSH、其他插件、字体、第三方产品图标、运行时或构建工具。

文档、Markdown、归档与 Git 清单读取逻辑由项目自行实现。压缩数据使用 Node 内置模块处理。安装包不携带办公文档、Git 程序、第三方图片、市场截图或额外命令行工具。新增面板只有在用户点击时才复制当前报告，不读取剪贴板。下载链接和在线文档由用户自行打开。

第三轮六套技能、对照逻辑、测试报告、补丁示例及演练均为本项目编写。预览使用生成的文件和模拟会话数据。Git、CODEOWNERS、Markdown、JUnit XML 与办公文件格式等名称用于说明输入范围。支持的语法子集以单款指南为准。

产品名仅用于识别兼容环境。请只处理有权使用的资料，反馈问题时优先使用合成样例，避免提交私人文档、日志、服务地址或凭据。

## Fourth round / 第四轮

The recovery, reconciliation and local review tools, synthetic fixtures, SVG designs and ZIP writer are original contributions to this repository. Optional offline readers use Node.js built-ins. DSH and its runtime are provided separately. Only process files that you are entitled to use. The project does not distribute third-party conversations, attachments, fonts, model weights or live credentials.

本轮恢复、对账与排障逻辑、模拟数据、图标和 ZIP 写入器由本项目编写。可选的离线读取器依赖本机 Node.js 内置功能。请仅处理已授权文件。发行包不含第三方会话、附件、字体、模型权重或真实凭据。

## 121–125

LXScopeQuarantine, LXSessionReweave, LXProfileSieveLab, LXReportParcelGate and LXOutputSpanPort are independent MIT-licensed implementations. Artwork consists of original vector paths and rendered icons. Preview images show our own panels with synthetic data. DSH and Windows APIs are used for interoperability. The DSH runtime, PowerShell, Windows libraries and the Linux guest used in QA are not distributed with the packages. Product names identify compatible software and do not imply endorsement.

# Rights and dependencies

Original source, writing, fixtures and vector artwork in this repository are distributed under the [MIT license](LICENSE).

- [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness/tree/dsh-v0.3.0-rc.5) is the target Host. Its [license](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.5/LICENSE) is MIT. The Host provides `@deepseek-ai/dsh-tools` and the optional `@deepseek-ai/dsh-storage-domain` interface. The plugin does not ship the Host or its assets.
- The optional preference facility uses [Zod](https://github.com/colinhacks/zod) supplied by the Host under its MIT license. No copy of that library is included.
- Node and pnpm run tests and prepare archives. Executables and dependency trees are excluded. The test suite creates synthetic data.
- Product names identify compatibility. The project does not claim affiliation or endorsement. Users remain responsible for permission to share their own files, logs and test cases.

- The optional Web view uses the Host's React runtime. It bundles no copy of React. Screenshots show the plugin's own live panel and synthetic samples. The view uses native text controls and original line icons.

## 权利与依赖

本项目原创代码、说明、合成样例和矢量图标采用 MIT 许可。插件通过宿主接口工作，不分发 DSH、Zod、Node、pnpm、第三方插件或商标图案。项目名与产品名只用于说明兼容关系。反馈时请使用合成输入，避免上传真实文件、会话和凭据。

# LXByteSelvedge · Long text reader / 超长文本续读

[Download / 下载 .tgz](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.2.0/lx-byte-selvedge-0.1.0.tgz) · [Guide and commands / 安装与命令](../packages/lx-byte-selvedge/README.md) · [Sample / 合成样例](../examples/long-line.json)

Keep the first and last character of a long line. Start with `/lxread help` in a local workspace. Enter the file's relative path and click **Open**. An incomplete UTF-8 character stays on the next page. In the example, the first segment stops at byte 4095. The next one begins with 🧭 and reaches byte 4132.

![Reader open in DSH Web](screenshots/lx-byte-selvedge/en.png)
![The final segment](screenshots/lx-byte-selvedge/end-en.png)

在本地工作区发送 `/lxread help`，在输入框上方选择「简体中文」。输入 `examples/long-line.json`，点击「打开」。示例把一个四字节字符放在分页边界，首段在 4095 字节处结束。点击「下一段」，可以看到完整的 🧭 和文件结尾。

![打开工作区文件](screenshots/lx-byte-selvedge/help-zh-CN.png)
![首段与继续按钮](screenshots/lx-byte-selvedge/zh-CN.png)
![续读到文件末尾](screenshots/lx-byte-selvedge/end-zh-CN.png)

These are live panel captures from DSH Web 0.3.0-rc.5 on Windows using a synthetic file. No account or user data is shown.
截图来自 Windows 上实际运行的 DSH Web 0.3.0-rc.5 插件面板，只展示合成文件。

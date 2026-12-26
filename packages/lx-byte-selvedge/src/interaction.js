import { DEFAULT_BYTES, MAX_BYTES } from './reader.js'

const messages = {
  NO_PAGE: [
    'Start with /lxread open followed by a relative path.',
    '请先输入 /lxread open 和文件相对路径。',
  ],
  USAGE: [
    'Use /lxread open followed by a file name, /lxread next or /lxread stop.',
    '请输入 /lxread open 文件名、/lxread next 或 /lxread stop。',
  ],
  UNAVAILABLE: ['This session has no available reading tool.', '当前会话没有可用的读取工具。'],
  BUSY: ['A page is loading. Wait for it to finish.', '上一段仍在读取，请稍候。'],
  INPUT: [
    'Check the arguments. Use a whole number of bytes from 4 to ' + MAX_BYTES + '.',
    '请检查参数。字节上限须为 4 到 ' + MAX_BYTES + ' 的整数。',
  ],
  PATH: [
    'Use a relative path inside the current workspace. Avoid links and parent folders.',
    '请使用当前工作区内的相对路径，避开链接和上级目录。',
  ],
  WORKSPACE: [
    'Open a local project with a working directory and retry there.',
    '请先打开有工作目录的本地项目，然后重试。',
  ],
  ACCESS: [
    'Cannot read the file. Check its name and read permission.',
    '无法读取文件，请检查文件名和读取权限。',
  ],
  REGULAR: ['Select a regular UTF-8 text file.', '请选择普通 UTF-8 文本文件。'],
  UNVERIFIED: [
    'File version or size unavailable. Use a local file with reliable metadata.',
    '无法核实文件版本或长度，请改用具有完整元数据的本地文件。',
  ],
  CHANGED: [
    'The file or workspace changed. Start again without the cursor.',
    '文件或工作区已变化，请去掉游标，从头读取。',
  ],
  CURSOR: [
    'Cursor unavailable. Continue with the last unused cursor in this session or start over.',
    '游标不可用。请在原会话使用上次未用的游标，或从头开始。',
  ],
  NOT_TEXT: [
    'Invalid UTF-8 or NUL detected. Check the encoding and use a text file.',
    '检测到无效 UTF-8 或空字节。请检查编码并使用文本文件。',
  ],
  CANCELLED: [
    'Read cancelled. Retry the last request when ready.',
    '已取消读取，需要时可重试上次请求。',
  ],
}

const help = [
  'LXByteSelvedge · Read long text\n' +
    'Start with /lxread open logs/report.json and replace the example path. Use /lxread next for one more page or /lxread stop to clear the position. Paths may contain spaces.\n' +
    'Ask the agent to use lx_read_text with a file_path relative to this project. For example, “Read only the first 4096 bytes of logs/report.json with lx_read_text.”\n' +
    'To continue, ask for the next segment of the same file in this session. One call reads up to ' +
    DEFAULT_BYTES +
    ' bytes by default. Unused cursors expire after 10 minutes or a plugin restart.\n' +
    'File content can enter chat history and model requests. Avoid sensitive files.\n' +
    'English  /lxread en    ·    简体中文  /lxread zh-CN',
  'LXByteSelvedge · 超长文本续读\n' +
    '输入 /lxread open logs/report.json，把示例路径换成项目内的文件。/lxread next 读取下一段，/lxread stop 清除位置。含空格的路径不用加引号。\n' +
    '告诉助手要读哪个文件，例如“用 lx_read_text 只读 logs/report.json 的前 4096 字节”。file_path 请用项目内的相对路径。\n' +
    '在同一会话说“继续读这个文件的下一段”。每次默认最多读取 ' +
    DEFAULT_BYTES +
    ' 字节。游标 10 分钟后或插件重启时失效。\n' +
    '文件内容可能进入会话记录和模型请求，请避开敏感文件。\n' +
    'English  /lxread en    ·    简体中文  /lxread zh-CN',
]

export function createInteraction(storage) {
  let current = 'en'
  try {
    if (storage?.get() === 'zh-CN') current = 'zh-CN'
  } catch {
    /* Keep the English first-run preference. */
  }

  const language = () => current
  const index = () => (current === 'zh-CN' ? 1 : 0)
  const explain = (code) => (Object.hasOwn(messages, code) ? messages[code] : messages.ACCESS)[index()]

  async function command(rawInput) {
    const choice = rawInput.trim()
    if (!choice || choice === 'help') return { kind: 'success', text: help[index()] }
    if (choice !== 'zh-CN' && choice !== 'en') {
      return {
        kind: 'error',
        text: index() ? '输入 /lxread en 或 /lxread zh-CN。' : 'Use /lxread en or /lxread zh-CN.',
      }
    }
    current = choice
    const zh = choice === 'zh-CN'
    try {
      await storage.set(choice)
      return {
        kind: 'success',
        text: zh
          ? '已切换到简体中文并保存在本机。输入 /lxread 查看用法。'
          : 'English is saved on this device. Type /lxread for help.',
      }
    } catch {
      return {
        kind: 'success',
        text: zh
          ? '已切换到简体中文，偏好未保存。请检查本机存储。'
          : 'English is active but could not be saved. Check local storage.',
      }
    }
  }

  function render({ start, end, total, done, next_cursor, text }) {
    const range = index()
      ? '字节 [' + start + ', ' + end + ')，共 ' + total + ' 字节'
      : 'Bytes [' + start + ', ' + end + ') of ' + total
    const progress = done
      ? index()
        ? '已读完'
        : 'End of file'
      : (index() ? '同一文件续读游标 ' : 'Next cursor for this file ') + next_cursor
    return [{ type: 'text', text: range + ' · ' + progress + '\n\n' + text }]
  }
  return { command, language, explain, render }
}

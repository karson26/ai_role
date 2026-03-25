# AI 销售角色模拟器

## 项目概述

AI 销售角色模拟器是一个基于 React 和 Redux 的前端应用，用于模拟销售场景中的客户对话，帮助销售人员练习应对各种客户情况的能力。

### 主要功能

- 场景选择：支持多种销售场景（价格异议、竞品对比、续约沟通等）
- 人设选择：不同类型的客户人设（多疑型、匆忙型、犹豫型）
- 语音识别：支持讯飞语音识别 API，实现实时语音输入
- 实时对话：与 AI 模拟的客户进行实时对话
- **实时字幕：说话5秒以上会有实时字幕显示**
- 对话总结：生成详细的对话反馈和改进建议
- 配置管理：管理场景、人设和语音设置
- 对话记录导出：支持导出对话历史记录

## 技术栈

- **前端框架**：React 19.2.4
- **状态管理**：Redux Toolkit 2.11.2
- **路由管理**：React Router 7.13.1
- **样式处理**：Sass 1.98.0
- **构建工具**：Vite 8.0.0
- **语音识别**：讯飞语音识别 API (WebSocket)
- **语音合成**：SpeechSynthesis API
- **加密**：CryptoJS (HMAC-SHA256 签名)

## 项目结构

```
├── src/
│   ├── hooks/                    # 自定义钩子
│   │   ├── __tests__/            # 测试文件
│   │   │   ├── useAudioVisualizer.test.js
│   │   │   ├── useSpeechRecognition.test.js
│   │   │   └── useTimer.test.js
│   │   ├── useAudioVisualizer.js    # 音频可视化
│   │   ├── useSpeechRecognition.js   # Web Speech API 识别
│   │   ├── useTimer.js              # 计时器
│   │   └── useXunfei.js             # 讯飞语音识别
│   ├── pages/                      # 页面组件
│   │   ├── admin/                   # 管理页面子组件
│   │   │   ├── PersonasManagement.jsx
│   │   │   ├── ScenesManagement.jsx
│   │   │   └── SpeechSettings.jsx
│   │   ├── Admin.jsx                # 管理页面
│   │   ├── Conversation.jsx         # 对话页面
│   │   ├── Start.jsx                # 首页
│   │   └── Summary.jsx              # 总结页面
│   ├── store/                      # Redux 状态管理
│   │   ├── appSlice.js              # 应用状态切片
│   │   └── store.js                 # 存储配置
│   ├── styles/                     # 样式文件
│   │   ├── Admin.scss
│   │   ├── Conversation.scss
│   │   ├── Start.scss
│   │   ├── Summary.scss
│   │   ├── _global.scss
│   │   └── _variables.scss
│   ├── utils/                      # 工具函数
│   │   ├── constants.js             # 常量配置（含讯飞配置）
│   │   ├── conversationHistory.js   # 对话历史管理
│   │   ├── conversationTimer.js     # 对话计时器
│   │   ├── exportUtils.js           # 导出工具
│   │   ├── restapi.js               # API 调用
│   │   └── speech.js                # 语音合成
│   ├── App.jsx                     # 应用根组件
│   └── main.jsx                    # 应用入口
├── public/                         # 静态资源
├── package.json                    # 项目配置
├── vite.config.js                  # Vite 配置
├── babel.config.js                  # Babel 配置
└── eslint.config.js                 # ESLint 配置
```

## 快速开始

### 环境要求

- Node.js 16.0 或更高版本
- npm 7.0 或更高版本

### 安装步骤

1. **克隆项目**
   ```bash
   git clone <项目地址>
   cd ai_role_player
   ```

2. **安装依赖**
   ```bash
   npm install
   ```

3. **启动开发服务器**
   ```bash
   npm run dev
   ```

4. **运行测试**
   ```bash
   npm test
   ```

5. **构建生产版本**
   ```bash
   npm run build
   ```

## 配置说明

### 讯飞语音识别配置

讯飞语音识别需要有效的 API 凭证。在 `src/utils/constants.js` 中配置：

```javascript
export const XUNFEI_CONFIG = {
  APP_ID: 'your_app_id',
  API_KEY: 'your_api_key',
  API_SECRET: 'your_api_secret',
  WS_URL: 'wss://iat-api.xfyun.cn/v2/iat',
  HOST: 'iat-api.xfyun.cn',
};
```

**获取方式**：

1. 前往 [讯飞开放平台](https://www.xfyun.cn/)
2. 注册/登录账号
3. 创建应用并开通「语音识别」服务
4. 获取 APPID、API Key 和 API Secret

## 使用指南

### 1. 首页 (Start)

- 选择销售场景（价格异议、竞品对比、续约沟通）
- 选择客户人设（多疑型、匆忙型、犹豫型）
- 点击「开始角色扮演」进入对话页面

- <img width="395" alt="image" src="https://github.com/user-attachments/assets/3028abff-1153-4f5d-88d1-831264561489" />


### 2. 对话页面 (Conversation)

- **语音输入**：点击麦克风按钮开始说话，再次点击停止
- **文字输入**：在输入框中输入文字，按 Enter 发送
- **语音播放**：AI 回复后会自动播放语音，可点击暂停按钮停止
- **音频可视化**：说话时会显示声音波形图
- **对话计时**：显示当前对话时长

- <img width="398" alt="image" src="https://github.com/user-attachments/assets/515ba4ee-d5fa-47d7-9cf0-7449384b9dca" />


### 3. 总结页面 (Summary)

- 查看 AI 生成的对话反馈和评分
- 查看优点、不足和改进建议
- 导出对话记录
- 查看对话总时长

<img width="395" height="953" alt="image" src="https://github.com/user-attachments/assets/8d108216-a5d5-4dd9-bb7b-5063460dd583" />
<img width="395" height="722" alt="image" src="https://github.com/user-attachments/assets/4f8dbb17-46d3-4bae-b2c4-c1551c8c98bc" />



### 4. 管理页面 (Admin)

- **场景管理**：添加、编辑、删除销售场景
- **人设管理**：添加、编辑、删除客户人设
- **朗读设置**：调整语速、语调和声音风格

<img width="395" height="1038" alt="image" src="https://github.com/user-attachments/assets/e5286de6-5fd4-4e6d-a141-f1dd1714634e" />
<img width="395" height="397" alt="image" src="https://github.com/user-attachments/assets/1004e89c-1b16-4cfd-9e76-c866c258a7de" />


## 核心功能详解

### 讯飞语音识别 (useXunfei)

使用讯飞 WebSocket API 实现实时语音识别，主要特性：

- **实时转写**：边说边转，延迟低
- **音频格式**：PCM 16kHz 单声道
- **VAD 支持**：端点检测，自动结束
- **断线重连**：WebSocket 自动重连机制

**主要接口**：

```javascript
const {
  isListening,        // 是否正在识别
  isConnecting,        // 是否正在连接
  recognizedText,      // 最终识别结果
  tempText,            // 临时识别结果（实时更新）
  error,               // 错误信息
  startListening,      // 开始识别
  stopListening,       // 停止识别
  cancelListening,     // 取消识别
  resetText,           // 重置识别结果
  cleanup,             // 清理资源
} = useXunfei({ stopAudioVisualizer, stopListeningTimer });
```

### 音频可视化 (useAudioVisualizer)

使用 AudioContext API 和 Canvas 实现声音波形图展示：

```javascript
const { initAudioVisualizer, drawWaveform, stopAudioVisualizer } = useAudioVisualizer();
```

### 计时器 (useTimer)

用于记录对话时长：

```javascript
const { duration, startTimer, stopTimer, resetTimer } = useTimer();
```

### 语音合成 (speech.js)

使用 SpeechSynthesis API 实现文本转语音：

```javascript
import { speak, stopSpeaking } from './utils/speech';

// 播放语音
speak(text, {
// 语速
speechRate: 1.0,
// 语调
speechPitch: 1.0,
// 声音
speechVoice: null,
onStart: () => {},
onEnd: () => {},
onError: (err) => {}
});
```

## API 集成

### 对话 API (restapi.js)

调用外部大模型 API 生成对话内容：

```javascript
import { sendMessage } from './utils/restapi';

sendMessage(messages, {
  onChunk: (chunk) => {},      // 流式响应回调
  onComplete: () => {},        // 完成回调
  onError: (error) => {}       // 错误回调
});
```

## 开发指南

### 代码规范

- 使用 ESLint 进行代码检查：`npm run lint`
- 遵循 React Hooks 最佳实践
- 组件拆分合理，职责单一
- 样式使用 Sass 模块化管理

### 测试

项目使用 Jest 进行单元测试：

```bash
# 运行所有测试
npm test

# 运行测试并显示覆盖率
npm test -- --coverage
```

测试文件位于 `src/hooks/__tests__/` 目录下。

### 新增功能流程

1. 确定功能需求
2. 设计组件/钩子结构
3. 实现核心逻辑
4. 编写单元测试
5. 添加样式和交互
6. 测试和优化

## 常见问题

### Q: 语音识别返回 "HTTP Authentication failed"

A: 讯飞 API 凭证无效或已过期。请检查 `src/utils/constants.js` 中的 `XUNFEI_CONFIG` 配置，确保使用有效的 APPID、API Key 和 API Secret。

### Q: 语音识别提示 "Unable to decode audio data"

A: 音频格式不匹配。请确保使用 ScriptProcessorNode 直接处理原始 PCM 数据，而非通过 MediaRecorder 编码的音频。

### Q: 语音合成没有声音

A: 请检查浏览器是否支持 SpeechSynthesis API，以及系统音量是否开启。

### Q: 对话记录导出失败

A: 请确保浏览器支持 Blob API 和 URL.createObjectURL。

### Q: 场景和人设管理不生效

A: 场景和人设数据存储在内存中，刷新页面后会重置为默认值。

## 部署说明

### 生产构建

```bash
npm run build
```

构建产物会生成在 `dist` 目录，可部署到任何静态网站托管服务。

### 预览构建

```bash
npm run preview
```

在本地预览生产构建版本。

## 许可证

MIT License

## 贡献

欢迎提交 Issue 和 Pull Request 来改进这个项目！

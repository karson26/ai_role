# AI 销售角色模拟器

## 项目概述

AI 销售角色模拟器是一个基于 React 和 Redux 的前端应用，用于模拟销售场景中的客户对话，帮助销售人员练习应对各种客户情况的能力。

### 主要功能
- 场景选择：支持多种销售场景（价格异议、竞品对比、续约沟通等）
- 人设选择：不同类型的客户人设（激进型、理性型、犹豫型）
- 语音识别：支持语音输入，实现"按住说话"功能
- 实时对话：与 AI 模拟的客户进行实时对话
- 对话总结：生成详细的对话反馈和改进建议
- 配置管理：管理场景、人设和语音设置
- 对话记录导出：支持导出对话历史记录

## 技术栈

- **前端框架**：React 19.2.4
- **状态管理**：Redux Toolkit 2.11.2
- **路由管理**：React Router 7.13.1
- **样式处理**：Sass 1.98.0
- **构建工具**：Vite 8.0.0
- **语音识别**：Web Speech API
- **语音合成**：SpeechSynthesis API

## 项目结构

```
├── src/
│   ├── hooks/              # 自定义钩子
│   │   ├── useAudioVisualizer.js  # 音频可视化
│   │   ├── useSpeechRecognition.js # 语音识别
│   │   └── useTimer.js      # 计时器
│   ├── pages/              # 页面组件
│   │   ├── admin/          # 管理页面子组件
│   │   │   ├── PersonasManagement.jsx  # 人设管理
│   │   │   ├── ScenesManagement.jsx    # 场景管理
│   │   │   └── SpeechSettings.jsx      # 语音设置
│   │   ├── Admin.jsx       # 管理页面
│   │   ├── Conversation.jsx # 对话页面
│   │   ├── Start.jsx       # 首页
│   │   └── Summary.jsx     # 总结页面
│   ├── store/              # Redux 状态管理
│   │   ├── appSlice.js     # 应用状态
│   │   └── store.js        # 存储配置
│   ├── styles/             # 样式文件
│   │   ├── Admin.scss      # 管理页面样式
│   │   ├── Conversation.scss # 对话页面样式
│   │   ├── Start.scss      # 首页样式
│   │   ├── Summary.scss    # 总结页面样式
│   │   ├── _global.scss    # 全局样式
│   │   └── _variables.scss # 样式变量
│   ├── utils/              # 工具函数
│   │   ├── constants.js    # 常量定义
│   │   ├── conversationHistory.js # 对话历史
│   │   ├── index.js        # 工具导出
│   │   ├── responseID.js   # 响应 ID 管理
│   │   ├── restapi.js      # API 调用
│   │   └── speech.js       # 语音合成
│   ├── App.jsx             # 应用根组件
│   └── main.jsx            # 应用入口
├── public/                 # 静态资源
├── package.json            # 项目配置
└── vite.config.js          # Vite 配置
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

4. **构建生产版本**
   ```bash
   npm run build
   ```

## 使用指南

### 1. 首页 (Start)
- 选择销售场景（价格异议、竞品对比、续约沟通）
- 选择客户人设（激进型、理性型、犹豫型）
- 点击"开始角色扮演"进入对话页面

### 2. 对话页面 (Conversation)
- **语音输入**：点击麦克风按钮开始说话，再次点击停止
- **文字输入**：在输入框中输入文字，按 Enter 发送
- **语音播放**：AI 回复后会自动播放语音，可点击暂停按钮停止
- **音频可视化**：说话时会显示声音波形图

### 3. 总结页面 (Summary)
- 查看 AI 生成的对话反馈和评分
- 查看优点、不足和改进建议
- 点击"导出对话记录"下载对话历史

### 4. 管理页面 (Admin)
- **场景管理**：添加、编辑、删除销售场景
- **人设管理**：添加、编辑、删除客户人设
- **朗读设置**：调整语速、语调和声音风格

## 核心功能详解

### 语音识别
使用 Web Speech API 实现实时语音识别，支持中文输入。通过自定义钩子 `useSpeechRecognition` 封装识别逻辑，实现开始/停止识别和结果处理。

### 语音合成
使用 SpeechSynthesis API 实现文本转语音功能，支持语速、语调和声音风格的调整。通过 `speech.js` 工具函数提供统一的语音播放接口。

### 音频可视化
使用 AudioContext API 和 Canvas 实现声音波形图展示，通过自定义钩子 `useAudioVisualizer` 封装可视化逻辑。

### 对话历史管理
通过 `conversationHistory.js` 管理全局对话历史，支持添加记录和导出功能。

### AI 对话
通过 `restapi.js` 调用外部大模型 API，实现与 AI 客户的实时对话。支持流式响应处理，提供更好的用户体验。

## 配置管理

### 场景配置
在 `constants.js` 中定义销售场景，每个场景包含：
- `id`：场景唯一标识
- `name`：场景名称
- `goal`：场景目标
- `opening`：客户开场白

### 人设配置
在 `constants.js` 中定义客户人设，每个人设包含：
- `id`：人设唯一标识
- `name`：人设名称
- `tone`：人设特点

### 语音设置
在 `speech.js` 中管理语音设置：
- `speechRate`：语速（0.5-2.0）
- `speechPitch`：语调（0-2）
- `speechVoice`：声音风格

## 常见问题

### Q: 语音识别不工作
A: 请确保浏览器支持 Web Speech API，并已授予麦克风权限。

### Q: 语音合成没有声音
A: 请检查浏览器是否支持 SpeechSynthesis API，以及系统音量是否开启。

### Q: 对话记录导出失败
A: 请确保浏览器支持 Blob API 和 URL.createObjectURL。

### Q: 场景和人设管理不生效
A: 场景和人设数据存储在内存中，刷新页面后会重置为默认值。

## 开发指南

### 代码规范
- 使用 ESLint 进行代码检查
- 遵循 React Hooks 最佳实践
- 组件拆分合理，职责单一
- 样式使用 Sass 模块化管理

### 新增功能流程
1. 确定功能需求
2. 设计组件结构
3. 实现核心逻辑
4. 添加样式和交互
5. 测试和优化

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
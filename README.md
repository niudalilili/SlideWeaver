# SlideWeaver

> 将任意文档瞬间转化为精美幻灯片，AI 自动提炼核心观点、生成结构化内容，让知识分享变得简单而专业。

[![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

![SlideWeaver Preview](https://via.placeholder.com/800x400/0a0a0a/ff6b35?text=SlideWeaver+Preview)

## ✨ 功能特点

- 🤖 **AI 智能解析** - 使用阿里云 Qwen 大模型自动提取核心观点
- � **多格式支持** - 支持 TXT、Markdown 等文档格式
- 🎨 **多种风格** - 工业科技 / 极简 / 教育三种主题风格
- ⚡ **一键体验** - 内置示例文档，无需准备即可快速体验
- 📊 **结构化输出** - 每页包含核心结论、要点、示例和备注
- 🖥️ **精美界面** - 极简工业风设计，支持全屏演示
- ⌨️ **键盘控制** - 方向键翻页，空格下一页，Esc 退出全屏
- � **导出功能** - 支持导出 JSON 和复制内容

## 🚀 快速开始

### 环境要求

- Node.js 18+
- 阿里云 DashScope API Key

### 安装

```bash
# 克隆项目
git clone https://github.com/yourusername/slideweaver.git
cd slideweaver

# 安装依赖
npm install
```

### 配置

1. 复制环境变量模板
```bash
cp .env.example .env
```

2. 编辑 `.env` 文件，填入你的 API Key
```env
QWEN_API_KEY=your_api_key_here
```

> 🔑 获取 API Key：[阿里云 DashScope 控制台](https://dashscope.console.aliyun.com/)

### 启动

```bash
npm start
```

访问 http://localhost:3000 开始使用

## 📖 使用指南

### 1. 上传文档
- 拖拽或点击上传 TXT / Markdown 文件
- 选择喜欢的风格（工业科技 / 极简 / 教育）

### 2. 一键体验
- 点击「⚡ TRY DEMO」使用内置 AI 介绍文档快速体验

### 3. 浏览幻灯片
- 点击翻页按钮或使用方向键
- 查看右侧边栏的核心结论、备注和示例

### 4. 导出与分享
- 点击「⬇ EXPORT JSON」导出完整数据
- 点击「⎘ COPY」复制当前页内容

## 🛠️ 技术栈

| 层级 | 技术 |
|------|------|
| 后端 | Node.js + Express |
| AI 模型 | 阿里云 Qwen (qwen-plus) |
| 前端 | 原生 HTML5 + CSS3 + JavaScript |
| 文件处理 | Multer |
| 部署 | 支持 Vercel / Railway / 自有服务器 |

## 📁 项目结构

```
slideweaver/
├── public/              # 静态资源
│   ├── index.html      # 主页面
│   ├── style.css       # 样式文件
│   └── app.js          # 前端逻辑
├── server.js           # 服务端入口
├── package.json
├── .env.example        # 环境变量模板
└── README.md
```

## 🎨 界面预览

### 上传界面
极简工业风设计，支持拖拽上传和风格选择

### 幻灯片展示
- 渐进式动画效果
- 结构化内容展示（标题 → 结论 → 要点 → 示例）
- 侧边栏显示详细备注

## 🔧 自定义配置

### 修改 AI 提示词
编辑 `server.js` 中的 `callQwenAPI` 函数，调整 `prompt` 内容以改变生成风格。

### 添加新主题
1. 在 `style.css` 中添加新的 CSS 变量
2. 在 `app.js` 中添加风格选项
3. 在 `server.js` 中添加对应的风格提示词

## 📄 许可证

[MIT](LICENSE) © 2024 SlideWeaver

## 🙏 致谢

- 由 [Trae](https://www.trae.ai/) 驱动开发
- AI 能力由 [阿里云 DashScope](https://dashscope.aliyun.com/) 提供

---

<p align="center">
  Made with ❤️ for better knowledge sharing
</p>

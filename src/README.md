
# 📚 故事分享平台

一个基于 React 的现代化故事分享平台，支持故事创作、发布、分享和管理功能。

## ✨ 特性

- 🎨 **现代化设计** - 采用深色主题，提供优雅的用户体验
- 📝 **故事管理** - 完整的故事创作、编辑、发布流程
- 🔍 **搜索发现** - 强大的搜索和分类功能
- 👥 **用户系统** - 用户注册、登录、个人资料管理
- 📁 **文件管理** - 支持多媒体文件上传和管理
- 📊 **数据分析** - 故事统计和用户行为分析
- 🔗 **社交分享** - 多平台分享功能
- 📱 **响应式设计** - 完美适配各种设备

## 🚀 快速开始

### 环境要求

- Node.js >= 16.0.0
- npm >= 8.0.0

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

### 构建生产版本

```bash
npm run build
```

### 预览生产版本

```bash
npm run preview
```

## 📁 项目结构

```
├── public/                 # 静态资源
│   ├── index.html         # HTML 模板
│   └── favicon.ico        # 网站图标
├── src/                   # 源代码
│   ├── components/        # React 组件
│   │   ├── ui/           # UI 组件库
│   │   ├── AboutHero.jsx
│   │   ├── AboutMission.jsx
│   │   ├── AboutStats.jsx
│   │   ├── AboutTeam.jsx
│   │   ├── AboutValues.jsx
│   │   ├── Comments.jsx
│   │   ├── CommentItem.jsx
│   │   ├── FileUpload.jsx
│   │   ├── FilePreview.jsx
│   │   ├── FileManager.jsx
│   │   ├── Footer.jsx
│   │   ├── MediaLibrary.jsx
│   │   ├── Navigation.jsx
│   │   ├── PreviewControls.jsx
│   │   ├── ProfileHeader.jsx
│   │   ├── ProfileOverview.jsx
│   │   ├── ProfileSettings.jsx
│   │   ├── ProfileStats.jsx
│   │   ├── ProfileStories.jsx
│   │   ├── ProfileTabs.jsx
│   │   ├── PublishHistory.jsx
│   │   ├── PublishPreview.jsx
│   │   ├── PublishSettings.jsx
│   │   ├── PublishSuccess.jsx
│   │   ├── PublishWizard.jsx
│   │   ├── RichTextEditor.jsx
│   │   ├── ShareCustomOptions.jsx
│   │   ├── ShareHistory.jsx
│   │   ├── ShareSocialPlatforms.jsx
│   │   ├── ShareStats.jsx
│   │   ├── ShareStoryInfo.jsx
│   │   ├── StoryCard.jsx
│   │   ├── StoryForm.jsx
│   │   ├── StoryPreview.jsx
│   │   ├── StorySettings.jsx
│   │   └── StorySidebar.jsx
│   ├── pages/            # 页面组件
│   │   ├── about.jsx
│   │   ├── admin.jsx
│   │   ├── edit.jsx
│   │   ├── files.jsx
│   │   ├── home.jsx
│   │   ├── login.jsx
│   │   ├── profile.jsx
│   │   ├── register.jsx
│   │   ├── search.jsx
│   │   ├── share.jsx
│   │   ├── stories.jsx
│   │   ├── story-detail.jsx
│   │   └── upload.jsx
│   ├── lib/              # 工具函数
│   │   └── utils.js
│   ├── App.jsx           # 应用入口
│   └── index.css         # 全局样式
├── .gitignore           # Git 忽略文件
├── package.json         # 项目配置
├── README.md            # 项目说明
└── tailwind.config.js   # Tailwind CSS 配置
```

## 🛠️ 技术栈

- **前端框架**: React 18
- **构建工具**: Vite
- **样式框架**: Tailwind CSS
- **UI 组件**: shadcn/ui
- **图标库**: Lucide React
- **状态管理**: React Hooks
- **路由**: React Router
- **表单处理**: React Hook Form
- **图表库**: Recharts

## 📖 功能模块

### 🏠 首页
- 故事列表展示
- 分类导航
- 搜索功能
- 热门推荐

### 📝 故事管理
- 故事创作和编辑
- 富文本编辑器
- 封面图片上传
- 发布设置

### 👤 用户系统
- 用户注册和登录
- 个人资料管理
- 故事收藏
- 阅读历史

### 📁 文件管理
- 多媒体文件上传
- 文件预览和管理
- 媒体库功能
- 批量操作

### 🔗 分享功能
- 多平台社交分享
- 自定义分享选项
- 分享历史记录
- 数据统计分析

## 🎨 设计系统

### 颜色主题
- **主背景**: #1E293B (深蓝色)
- **强调色**: #FF6B35 (橙红色)
- **成功色**: #10B981 (绿色)
- **信息色**: #3B82F6 (蓝色)
- **文字色**: #374151, #6B7280 (灰色层次)

### 字体系统
- **标题字体**: 'Noto Serif SC', serif
- **正文字体**: 'Source Han Pro', sans-serif

### 组件规范
- 使用 shadcn/ui 组件库
- 遵循 Tailwind CSS 设计规范
- 响应式设计原则
- 无障碍访问支持

## 🚀 部署

### GitHub Pages 部署

1. 构建项目
```bash
npm run build
```

2. 部署到 GitHub Pages
```bash
npm run deploy
```

3. 访问 `https://[username].github.io/[repository-name]`

### 环境变量

创建 `.env` 文件：

```env
VITE_API_URL=https://api.example.com
VITE_APP_TITLE=故事分享平台
```

## 🤝 贡献指南

1. Fork 项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开 Pull Request

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情

## 📞 联系方式

- 项目链接: [https://github.com/username/story-platform](https://github.com/username/story-platform)
- 问题反馈: [Issues](https://github.com/username/story-platform/issues)

## 🙏 致谢

感谢所有为这个项目做出贡献的开发者和设计师！

---

⭐ 如果这个项目对你有帮助，请给它一个星标！

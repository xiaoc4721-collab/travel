# 旅行记录APP - 简易HTML框架

## 项目概述
这是一个基于HTML/CSS/JavaScript的旅行记录APP前端框架，实现了应用大纲中的主要功能界面。

## 文件结构
```
旅行APP/
├── index.html          # 主HTML文件
├── style.css           # 自定义样式文件
├── app.js              # JavaScript功能文件
├── app-outline.md      # 应用开发大纲
└── README.md           # 本文件
```

## 功能特性
1. **响应式设计** - 适配桌面和移动设备
2. **多页面切换** - 单页面应用架构
3. **完整功能模块**：
   - 仪表盘（统计概览）
   - 世界地图界面
   - AI旅行规划器
   - 票务比价系统
   - 美食发现平台
   - 个人中心设置

## 使用的技术
- **HTML5** - 语义化标记
- **Tailwind CSS** - 实用优先的CSS框架
- **Font Awesome** - 图标库
- **原生JavaScript** - 页面交互逻辑

## 快速开始

### 方法1：直接打开（最简单）
1. 在文件管理器中找到 `index.html` 文件
2. 双击在浏览器中打开

### 方法2：本地服务器运行（推荐）
```bash
# 进入项目目录
cd /Users/cuiyu/旅行APP

# 安装依赖（仅需一次）
npm install

# 启动本地服务器
npm start
```
然后在浏览器中访问 http://localhost:3000

### 方法3：使用Python简单服务器
```bash
cd /Users/cuiyu/旅行APP
python -m http.server 8000
```
访问 http://localhost:8000

## 部署到网络

### GitHub Pages（免费）
1. 创建GitHub仓库
2. 将项目文件推送到仓库
3. 在仓库设置中启用GitHub Pages
4. 访问 `https://你的用户名.github.io/仓库名`

### Vercel（推荐，免费且快速）
1. 注册Vercel账号
2. 安装Vercel CLI或使用网页拖拽上传
3. 将项目文件夹拖到Vercel部署界面
4. 自动生成可访问的URL

### Netlify（免费）
1. 注册Netlify账号
2. 拖拽项目文件夹到Netlify部署区域
3. 获得永久可访问的URL

## 页面导航
- **仪表盘**：首页，显示旅行统计和快速操作
- **世界地图**：交互式地图界面（占位图）
- **旅行规划**：AI行程生成器
- **票务比价**：航班/酒店价格比较
- **美食发现**：餐厅推荐和社交媒体内容
- **个人中心**：用户资料管理
- **设置**：应用偏好设置

## 自定义开发
1. 修改 `style.css` 调整样式
2. 编辑 `app.js` 添加交互功能
3. 更新 `index.html` 调整页面结构

## 下一步开发建议
1. 集成真实地图API（Leaflet/Mapbox）
2. 连接后端API获取真实数据
3. 实现用户认证系统
4. 添加数据持久化功能
5. 优化移动端用户体验

## 浏览器兼容性
- Chrome 60+
- Firefox 55+
- Safari 11+
- Edge 79+

## 许可证
仅供学习和演示使用
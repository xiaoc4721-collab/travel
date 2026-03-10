# 旅行记录APP开发大纲

## 项目概述
**应用名称**: 世界这本书你翻到了第几页
**核心理念**: 记录人生旅行轨迹，连接过去、现在与未来的旅行体验
**应用类型**: 响应式网页应用（支持桌面/移动端）
**目标用户**: 旅行爱好者、生活记录者、旅行规划者

---

## 核心功能模块

### 1. 旅行记录与足迹地图
- **世界地图可视化**: 使用交互式地图（Leaflet/Mapbox）显示用户去过的国家/地区
- **层级钻取**: 世界地图 → 国家 → 城市 → 景点/美食
- **地点记录**:
  - 添加国家、城市、景点、美食记录
  - 上传旅行照片（按地点分类）
  - 添加旅行日期、心情、笔记
- **足迹统计**:
  - 已访问国家/城市数量统计
  - 旅行时间线可视化
  - 地理分布分析

### 2. AI旅行规划引擎
- **智能行程生成**:
  - 基于目的地、旅行时长、预算、兴趣偏好生成个性化行程
  - 整合Google Maps API获取地理位置、路线、交通信息
- **主题推荐**:
  - 文化探索之旅、美食之旅、自然风光之旅、冒险之旅等主题方案
- **实时调整**: 根据用户反馈实时优化行程安排

### 3. 票务与费用汇总
- **多平台比价**:
  - 聚合机票、酒店、景区门票价格（对接OTA平台API）
  - 价格趋势分析，推荐最佳预订时间
- **费用管理**:
  - 旅行预算规划工具
  - 实际花费跟踪与记录
  - 费用分类统计（交通、住宿、餐饮、娱乐）

### 4. 社交媒体美食发现
- **内容聚合**:
  - 从抖音、小红书等平台抓取目的地美食推荐
  - 用户评价与评分整合
- **智能推荐**:
  - 基于用户口味偏好推荐当地美食
  - 热门餐厅排行榜
- **用户生成内容**:
  - 用户可添加自己的美食发现与评价

---

## 技术架构

### 前端技术栈
- **框架**: React 18 + TypeScript
- **状态管理**: Redux Toolkit / Zustand
- **地图组件**: Leaflet / Mapbox GL JS
- **UI组件库**: Ant Design / MUI
- **图表可视化**: Recharts / D3.js
- **样式方案**: CSS Modules / Tailwind CSS
- **构建工具**: Vite

### 后端技术栈
- **运行时**: Node.js + Express / Python + FastAPI
- **API设计**: RESTful API + GraphQL（可选）
- **认证授权**: JWT + OAuth 2.0
- **文件存储**: AWS S3 / Cloudinary（图片）
- **任务队列**: Bull / Celery（用于后台数据抓取）

### 数据库设计
- **主数据库**: PostgreSQL
- **缓存层**: Redis（会话缓存、热点数据）
- **地理位置存储**: PostGIS扩展
- **文档存储**: MongoDB（用户生成内容、社交媒体数据）

#### 主要数据表
1. `users` - 用户基本信息
2. `countries` / `cities` / `attractions` / `foods` - 地理位置层级数据
3. `user_visits` - 用户访问记录（关联地点、照片、笔记）
4. `travel_plans` - 旅行计划
5. `itinerary_items` - 行程详细项
6. `bookings` - 票务/预订记录
7. `social_media_posts` - 社交媒体聚合内容

### 第三方服务集成
- **地图服务**: Google Maps API / Mapbox API
- **行程规划**: 集成GPT-4/Claude API进行智能推荐
- **票务聚合**: Skyscanner、Booking.com、Klook等平台API
- **社交媒体**: 抖音、小红书开放API（如可用）或Web爬虫
- **支付网关**: Stripe / PayPal（如需付费功能）
- **云服务**: AWS / Azure / GCP（部署与存储）

---

## 前端页面结构

### 1. 登录/注册页面
- 邮箱/密码登录
- 社交媒体登录（微信、Google）
- 新用户注册

### 2. 主仪表盘
- 个人旅行统计概览
- 快速访问入口
- 最近活动时间线

### 3. 世界地图页面
- 交互式世界地图
- 国家/城市标记（按访问状态区分）
- 点击钻取详细信息
- 筛选视图（按时间、类型）

### 4. 地点详情页面
- 地点基本信息
- 用户照片画廊
- 旅行笔记与回忆
- 相关美食推荐

### 5. 旅行规划页面
- 目的地选择
- 旅行参数设置（时间、预算、兴趣）
- AI行程生成与编辑
- 行程导出/分享

### 6. 票务比价页面
- 多平台价格对比
- 筛选与排序功能
- 直接预订链接

### 7. 美食发现页面
- 基于城市的美食推荐
- 用户评价与评分
- 餐厅详细信息

### 8. 个人中心
- 个人资料管理
- 旅行记录管理
- 系统设置

---

## API接口规划

### 认证相关
- `POST /api/auth/register` - 用户注册
- `POST /api/auth/login` - 用户登录
- `POST /api/auth/logout` - 用户登出
- `GET /api/auth/me` - 获取当前用户信息

### 地点与记录
- `GET /api/locations/countries` - 获取国家列表
- `GET /api/locations/cities?country=:country` - 获取城市列表
- `POST /api/visits` - 添加访问记录
- `GET /api/visits?user_id=:userId` - 获取用户访问记录
- `POST /api/photos` - 上传旅行照片

### 旅行规划
- `POST /api/plans/generate` - 生成AI旅行计划
- `GET /api/plans/:planId` - 获取计划详情
- `PUT /api/plans/:planId` - 更新旅行计划
- `DELETE /api/plans/:planId` - 删除旅行计划

### 票务比价
- `GET /api/flights?from=:from&to=:to&date=:date` - 查询航班
- `GET /api/hotels?city=:city&check_in=:checkIn` - 查询酒店
- `GET /api/attraction-tickets?location=:location` - 查询景区门票

### 美食推荐
- `GET /api/foods/recommendations?city=:city` - 获取美食推荐
- `GET /api/foods/:foodId` - 获取美食详情
- `POST /api/foods/reviews` - 添加美食评价

---

## 开发路线图

### 第一阶段：MVP版本（1-2个月）
1. 用户认证系统
2. 基本地点数据库（国家、城市）
3. 简单旅行记录功能（添加地点、笔记）
4. 静态世界地图展示

### 第二阶段：核心功能（2-3个月）
1. 照片上传与管理
2. AI旅行规划基础版
3. 第三方票务API集成（1-2个平台）
4. 社交媒体美食数据抓取

### 第三阶段：功能完善（1-2个月）
1. 高级地图可视化（热力图、时间线）
2. AI行程优化算法
3. 多平台票务比价
4. 用户社交功能（分享、关注）

### 第四阶段：优化与扩展（持续）
1. 移动端应用（React Native）
2. 离线功能支持
3. 多语言国际化
4. 高级数据分析仪表板

---

## 项目文件结构

```
travel-app/
├── frontend/                 # 前端代码
│   ├── public/              # 静态资源
│   ├── src/
│   │   ├── components/      # 可复用组件
│   │   │   ├── map/        # 地图相关组件
│   │   │   ├── forms/      # 表单组件
│   │   │   └── common/     # 通用组件
│   │   ├── pages/          # 页面组件
│   │   │   ├── Dashboard/
│   │   │   ├── MapView/
│   │   │   ├── PlanTravel/
│   │   │   └── Profile/
│   │   ├── services/       # API服务层
│   │   ├── store/          # 状态管理
│   │   ├── utils/          # 工具函数
│   │   └── styles/         # 样式文件
│   └── package.json
│
├── backend/                 # 后端代码
│   ├── src/
│   │   ├── controllers/    # 控制器
│   │   ├── models/         # 数据模型
│   │   ├── routes/         # 路由定义
│   │   ├── services/       # 业务逻辑
│   │   ├── middleware/     # 中间件
│   │   └── utils/          # 工具函数
│   ├── config/             # 配置文件
│   └── package.json
│
├── database/               # 数据库脚本
│   ├── migrations/         # 数据迁移
│   └── seeds/             # 初始数据
│
├── scripts/               # 运维脚本
│   ├── data-scraping/     # 数据抓取脚本
│   └── deployment/        # 部署脚本
│
├── docs/                  # 项目文档
├── tests/                 # 测试文件
└── docker-compose.yml     # Docker编排
```

---

## 关键成功因素

1. **用户体验**: 直观的地图交互与流畅的旅行记录流程
2. **数据质量**: 准确的地理位置信息与丰富的POI数据
3. **AI实用性**: 真正有用的旅行规划建议，而非泛泛而谈
4. **性能优化**: 地图渲染性能、图片加载速度
5. **数据隐私**: 用户旅行数据的安全与隐私保护

---

## 风险与应对

1. **第三方API限制**: 设计降级方案，当API不可用时提供基础功能
2. **数据抓取法律风险**: 严格遵守平台条款，考虑官方API合作
3. **地理位置数据准确性**: 建立数据验证与更新机制
4. **AI推荐质量**: 建立用户反馈循环，持续优化算法

---

*大纲版本: 1.0*
*创建日期: 2026-03-10*
*最后更新: 2026-03-10*
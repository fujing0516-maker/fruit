# 校园水果点单系统 - 前端

Vue3 + JavaScript + Element Plus 完整前端项目

## ✨ 特性

- 🎨 现代化 UI 设计，使用 Element Plus 组件库
- 📱 完全响应式，支持移动端和桌面端
- ⚡ 基于 Vite 的快速开发体验
- 🔄 使用 Pinia 进行状态管理
- 🛣️ Vue Router 路由管理
- 🎯 Composition API + `<script setup>` 语法糖
- 🔍 实时搜索功能
- 🛒 完整的购物车功能
- 📦 订单管理系统
- 👤 用户认证和个人中心

## 🚀 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:5173

### 构建生产版本

```bash
npm run build
```

**生产环境优化：**
- ✅ 自动移除所有 `console` 和 `debugger` 语句
- ✅ 代码压缩和优化
- ✅ 自动代码分割（Vue 核心库、Element Plus 等）
- ✅ 资源优化和压缩

构建产物在 `dist/` 目录，可以部署到任何静态文件服务器。

### 配置 API 地址

通过环境变量配置 API 地址（可选）：

创建 `.env.production` 文件：
```
VITE_API_BASE_URL=https://your-api-domain.com/api
```

创建 `.env.development` 文件：
```
VITE_API_BASE_URL=http://localhost:8080/api
```

如果不配置，默认使用 `http://localhost:8080/api`

## 📦 技术栈

- **Vue 3.5+** - 渐进式 JavaScript 框架
- **Vue Router 4** - 官方路由管理器
- **Pinia 2** - 状态管理
- **Element Plus 2** - UI 组件库
- **Axios** - HTTP 客户端
- **Vite 7** - 构建工具

## 📁 项目结构

```
web/
├── src/
│   ├── api/              # API 接口
│   ├── components/       # 公共组件
│   ├── pages/           # 页面组件
│   ├── router/          # 路由配置
│   ├── stores/          # 状态管理
│   ├── styles/          # 全局样式
│   ├── utils/           # 工具函数
│   ├── App.vue          # 根组件
│   └── main.js          # 入口文件
├── public/              # 静态资源
└── index.html           # HTML 模板
```

## 🎯 主要功能

### 用户功能
- ✅ 用户注册/登录
- ✅ 个人信息管理
- ✅ 自动登录状态恢复

### 商品功能
- ✅ 商品列表展示
- ✅ 分类浏览
- ✅ 实时搜索
- ✅ 商品详情
- ✅ 库存状态显示

### 购物车功能
- ✅ 添加/删除商品
- ✅ 修改数量
- ✅ 清空购物车
- ✅ 实时总价计算

### 订单功能
- ✅ 创建订单
- ✅ 订单列表
- ✅ 订单状态查看

## 🔧 配置说明

### API 地址配置

修改 `src/api/index.js` 中的 `baseURL`：

```javascript
const api = axios.create({
  baseURL: 'http://localhost:8080/api',  // 修改这里
  // ...
})
```

### 路由配置

路由定义在 `src/router/index.js`，包含：
- 路由守卫（登录验证）
- 页面标题设置
- 路由重定向

## 📝 开发规范

1. **组件命名**：页面组件使用 `XxxPage.vue`，公共组件使用 `XxxComponent.vue`
2. **代码风格**：使用 `<script setup>` 语法糖
3. **样式**：使用 scoped 样式，避免样式污染
4. **API 调用**：统一通过 `src/api/index.js` 中的方法

## 🐛 常见问题

### 1. 启动失败
- 检查 Node.js 版本（需要 >= 20.19.0 或 >= 22.12.0）
- 删除 `node_modules` 和 `package-lock.json`，重新安装

### 2. API 请求失败
- 确保后端服务运行在 `http://localhost:8080`
- 检查后端 CORS 配置

### 3. 图片不显示
- 检查图片 URL
- 使用 `getImageUrl()` 工具函数

## 📚 更多文档

详细开发指南请查看 [PROJECT_GUIDE.md](./PROJECT_GUIDE.md)

## 📄 License

MIT

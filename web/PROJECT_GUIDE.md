# 校园水果点单系统 - 前端项目完整指南

## 📋 项目概述

这是一个基于 Vue 3 + JavaScript + Element Plus 的现代化前端项目，采用 Composition API 和 `<script setup>` 语法糖开发。

## 🚀 快速开始

### 1. 安装依赖

```bash
cd web
npm install
```

### 2. 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:5173

### 3. 构建生产版本

```bash
npm run build
```

## 📁 项目结构

```
web/
├── src/
│   ├── api/              # API 接口封装
│   │   └── index.js      # 所有 API 接口定义
│   ├── components/       # 公共组件
│   │   ├── SiteHeader.vue    # 网站头部导航
│   │   └── SiteFooter.vue    # 网站底部
│   ├── pages/           # 页面组件
│   │   ├── HomePage.vue      # 首页（商品列表）
│   │   ├── LoginPage.vue     # 登录页
│   │   ├── RegisterPage.vue  # 注册页
│   │   ├── CategoryPage.vue # 分类页
│   │   ├── DetailPage.vue    # 商品详情页
│   │   ├── CartPage.vue      # 购物车页
│   │   ├── CheckoutPage.vue  # 结算页
│   │   ├── OrdersPage.vue    # 订单列表页
│   │   └── ProfilePage.vue   # 个人中心页
│   ├── router/          # 路由配置
│   │   └── index.js     # 路由定义和守卫
│   ├── stores/          # Pinia 状态管理
│   │   ├── user.js      # 用户状态
│   │   └── cart.js      # 购物车状态
│   ├── styles/          # 全局样式
│   │   └── global.css   # 全局 CSS 变量和样式
│   ├── utils/           # 工具函数
│   │   └── index.js     # 通用工具函数
│   ├── App.vue          # 根组件
│   └── main.js          # 入口文件
├── public/              # 静态资源
├── index.html           # HTML 模板
├── vite.config.js       # Vite 配置
└── package.json         # 项目配置
```

## 🎨 功能模块

### 1. 用户模块
- ✅ 用户注册（表单验证）
- ✅ 用户登录（状态持久化）
- ✅ 个人信息管理
- ✅ 自动登录状态恢复

### 2. 商品模块
- ✅ 商品列表展示（首页）
- ✅ 分类浏览
- ✅ 商品搜索（实时搜索）
- ✅ 商品详情查看
- ✅ 库存状态显示
- ✅ 图片加载错误处理

### 3. 购物车模块
- ✅ 添加商品到购物车
- ✅ 修改商品数量
- ✅ 删除商品
- ✅ 清空购物车
- ✅ 购物车商品总数显示（Header）
- ✅ 购物车总价计算

### 4. 订单模块
- ✅ 创建订单（从购物车）
- ✅ 订单列表查看
- ✅ 订单状态显示
- ✅ 订单详情

### 5. UI/UX 优化
- ✅ 响应式设计（移动端适配）
- ✅ 加载状态提示
- ✅ 错误处理
- ✅ 空状态展示
- ✅ 图片懒加载和错误处理
- ✅ 平滑滚动动画

## 🔧 技术栈

- **Vue 3.5+** - 渐进式 JavaScript 框架
- **Vue Router 4** - 官方路由管理器
- **Pinia 2** - 状态管理（Vuex 的替代品）
- **Element Plus 2** - UI 组件库
- **Axios** - HTTP 客户端
- **Vite 7** - 下一代前端构建工具

## 📝 代码规范

### 组件命名
- 页面组件：`XxxPage.vue`（如 `HomePage.vue`）
- 公共组件：`XxxComponent.vue`（如 `SiteHeader.vue`）

### 文件结构
```vue
<template>
  <!-- 模板内容 -->
</template>

<script setup>
// 导入
// 响应式数据
// 计算属性
// 方法
// 生命周期
</script>

<style scoped>
/* 样式 */
</style>
```

### API 调用
所有 API 调用都通过 `src/api/index.js` 中定义的方法进行。

### 状态管理
使用 Pinia 进行状态管理：
- `useUserStore` - 用户相关状态
- `useCartStore` - 购物车相关状态

## 🔌 API 配置

默认 API 基础地址：`http://localhost:8080/api`

修改位置：`src/api/index.js`

```javascript
const api = axios.create({
  baseURL: 'http://localhost:8080/api',  // 修改这里
  // ...
})
```

## 🎯 路由说明

| 路径 | 页面 | 说明 |
|------|------|------|
| `/` | 首页 | 商品列表、搜索、分类 |
| `/login` | 登录页 | 需要未登录状态 |
| `/register` | 注册页 | 需要未登录状态 |
| `/category/:category?` | 分类页 | 可选分类参数 |
| `/detail/:id` | 商品详情 | 商品ID |
| `/cart` | 购物车 | 需要登录 |
| `/checkout` | 结算页 | 需要登录 |
| `/orders` | 订单列表 | 需要登录 |
| `/profile` | 个人中心 | 需要登录 |

## 🛠️ 开发建议

### 1. 添加新页面
1. 在 `src/pages/` 创建页面组件
2. 在 `src/router/index.js` 添加路由
3. 如需状态管理，在 `src/stores/` 创建 store

### 2. 添加新 API
在 `src/api/index.js` 中添加新的 API 方法

### 3. 添加工具函数
在 `src/utils/index.js` 中添加通用函数

### 4. 样式规范
- 使用 CSS 变量（定义在 `src/styles/global.css`）
- 使用 scoped 样式避免样式污染
- 响应式设计使用媒体查询

## 🐛 常见问题

### 1. API 请求失败
- 检查后端服务是否运行
- 检查 CORS 配置
- 检查 API 地址是否正确

### 2. 图片不显示
- 检查图片 URL 是否正确
- 使用 `getImageUrl()` 工具函数处理图片路径
- 检查网络连接

### 3. 登录状态丢失
- 检查 localStorage 是否被清除
- 检查浏览器隐私设置

## 📦 构建部署

### 开发环境
```bash
npm run dev
```

### 生产构建
```bash
npm run build
```

构建产物在 `dist/` 目录，可以部署到任何静态文件服务器。

### 预览构建结果
```bash
npm run preview
```

## 🔐 安全注意事项

1. **API Token**：当前使用 localStorage 存储，生产环境建议使用更安全的方式
2. **XSS 防护**：Vue 3 已内置 XSS 防护
3. **CORS**：确保后端正确配置 CORS

## 📚 相关文档

- [Vue 3 文档](https://vuejs.org/)
- [Vue Router 文档](https://router.vuejs.org/)
- [Pinia 文档](https://pinia.vuejs.org/)
- [Element Plus 文档](https://element-plus.org/)
- [Vite 文档](https://vitejs.dev/)

## 🎉 功能完成度

- ✅ 用户注册/登录
- ✅ 商品浏览（列表、分类、搜索、详情）
- ✅ 购物车管理
- ✅ 订单创建和查看
- ✅ 个人信息管理
- ✅ 响应式设计
- ✅ 错误处理
- ✅ 加载状态
- ✅ 图片处理

## 📞 技术支持

如有问题，请检查：
1. 控制台错误信息
2. 网络请求状态
3. 后端服务状态
4. 浏览器兼容性

---

**祝开发愉快！** 🚀


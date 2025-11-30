# 校园水果点单系统 - 前端系统设计文档

## 一、系统架构

### 1.1 技术栈
- **框架**: Vue 3.5+ (Composition API + `<script setup>`)
- **路由**: Vue Router 4
- **状态管理**: Pinia 2
- **UI 组件库**: Element Plus 2
- **HTTP 客户端**: Axios
- **构建工具**: Vite 7

### 1.2 项目结构
```
web/
├── src/
│   ├── api/              # API 接口封装
│   │   └── index.js      # 统一 API 管理
│   ├── components/       # 公共组件
│   │   ├── SiteHeader.vue    # 网站头部
│   │   └── SiteFooter.vue    # 网站底部
│   ├── pages/           # 页面组件
│   │   ├── HomePage.vue         # 首页（水果展示）
│   │   ├── CategoryPage.vue     # 分类页
│   │   ├── DetailPage.vue       # 商品详情页
│   │   ├── CartPage.vue         # 购物车
│   │   ├── CheckoutPage.vue     # 结算页
│   │   ├── OrdersPage.vue       # 订单列表
│   │   ├── ProfilePage.vue      # 个人中心
│   │   ├── LoginPage.vue         # 用户登录
│   │   ├── RegisterPage.vue     # 用户注册
│   │   ├── AdminLoginPage.vue    # 管理员登录
│   │   ├── AdminDashboard.vue    # 管理员后台首页
│   │   ├── AdminFruitManage.vue  # 水果管理
│   │   └── AdminOrderManage.vue  # 订单管理
│   ├── router/          # 路由配置
│   │   └── index.js
│   ├── stores/          # Pinia 状态管理
│   │   ├── user.js      # 用户状态
│   │   ├── cart.js      # 购物车状态
│   │   └── admin.js     # 管理员状态
│   ├── utils/           # 工具函数
│   │   └── index.js
│   ├── styles/          # 全局样式
│   │   └── global.css
│   ├── App.vue          # 根组件
│   └── main.js          # 入口文件
├── public/              # 静态资源
└── index.html           # HTML 模板
```

## 二、功能模块设计

### 2.1 用户端功能

#### 2.1.1 水果展示模块
**页面**: `HomePage.vue`, `CategoryPage.vue`, `DetailPage.vue`

**功能**:
- ✅ 浏览所有可购买的水果
- ✅ 显示水果信息（名称、图片、价格、重量、产地、描述）
- ✅ 按分类展示（时令水果、进口水果、热带水果等）
- ✅ 搜索功能（按名称、标题、描述搜索）
- ✅ 商品详情页（完整信息展示）
- ✅ 库存状态显示（仅剩X件、已售罄）

**路由**:
- `/` - 首页
- `/category/:category?` - 分类页
- `/detail/:id` - 商品详情

#### 2.1.2 购物车模块
**页面**: `CartPage.vue`

**功能**:
- ✅ 添加商品到购物车
- ✅ 显示购物车商品列表（名称、价格、数量）
- ✅ 修改商品数量
- ✅ 删除商品
- ✅ 清空购物车
- ✅ 实时计算总价

**路由**: `/cart` (需要登录)

#### 2.1.3 下单结算模块
**页面**: `CheckoutPage.vue`

**功能**:
- ✅ 确认订单信息
- ✅ 收货地址管理
- ✅ 联系方式确认
- ✅ 水果清单展示
- ✅ 总金额计算
- ✅ 支付方式选择（微信支付、支付宝支付）
- ✅ 提交订单
- ✅ 订单确认信息展示

**路由**: `/checkout` (需要登录)

#### 2.1.4 订单管理模块
**页面**: `OrdersPage.vue`

**功能**:
- ✅ 查看订单列表
- ✅ 订单状态筛选（待支付、已支付、已完成、已取消）
- ✅ 订单详情查看
- ✅ 订单状态操作（取消订单、确认收货）

**路由**: `/orders` (需要登录)

#### 2.1.5 用户管理模块
**页面**: `LoginPage.vue`, `RegisterPage.vue`, `ProfilePage.vue`

**功能**:
- ✅ 用户注册（手机号/邮箱注册）
- ✅ 用户登录（身份验证）
- ✅ 个人信息管理
  - 修改昵称
  - 修改手机号
  - 修改邮箱
  - 修改收货地址
- ✅ 自动登录状态恢复

**路由**:
- `/login` - 登录（需要未登录）
- `/register` - 注册（需要未登录）
- `/profile` - 个人中心（需要登录）

### 2.2 管理员端功能

#### 2.2.1 管理员登录模块
**页面**: `AdminLoginPage.vue`

**功能**:
- ✅ 管理员登录（用户名+密码）
- ✅ 身份验证
- ✅ 登录状态管理

**路由**: `/admin/login` (需要未登录管理员)

#### 2.2.2 管理员后台首页
**页面**: `AdminDashboard.vue`

**功能**:
- ✅ 数据统计展示
  - 总订单数
  - 今日订单数
  - 总水果数
  - 总用户数
- ✅ 快捷操作入口
- ✅ 最近订单列表

**路由**: `/admin` (需要管理员登录)

#### 2.2.3 水果管理模块
**页面**: `AdminFruitManage.vue`

**功能**:
- ✅ 水果列表展示（表格形式）
- ✅ 添加新水果
  - 名称、价格、重量、产地
  - 描述、图片URL、分类
  - 库存数量
- ✅ 编辑水果信息
  - 修改所有字段
  - 图片更新
  - 价格调整
- ✅ 删除水果
- ✅ 上下架操作（is_available）
- ✅ 搜索和筛选功能

**路由**: `/admin/fruit` (需要管理员登录)

#### 2.2.4 订单管理模块
**页面**: `AdminOrderManage.vue`

**功能**:
- ✅ 查看所有订单
- ✅ 订单状态筛选
- ✅ 订单详情查看
- ✅ 订单处理操作
  - 发货确认
  - 订单取消
  - 状态更新
- ✅ 订单搜索（按订单号、用户）

**路由**: `/admin/order` (需要管理员登录)

## 三、路由设计

### 3.1 用户端路由
```javascript
{
  path: '/',
  name: 'Home',
  component: HomePage,
  meta: { title: '首页' }
},
{
  path: '/login',
  name: 'Login',
  component: LoginPage,
  meta: { title: '登录', requiresGuest: true }
},
{
  path: '/register',
  name: 'Register',
  component: RegisterPage,
  meta: { title: '注册', requiresGuest: true }
},
{
  path: '/category/:category?',
  name: 'Category',
  component: CategoryPage,
  meta: { title: '分类' }
},
{
  path: '/detail/:id',
  name: 'Detail',
  component: DetailPage,
  meta: { title: '商品详情' }
},
{
  path: '/cart',
  name: 'Cart',
  component: CartPage,
  meta: { title: '购物车', requiresAuth: true }
},
{
  path: '/checkout',
  name: 'Checkout',
  component: CheckoutPage,
  meta: { title: '结算', requiresAuth: true }
},
{
  path: '/orders',
  name: 'Orders',
  component: OrdersPage,
  meta: { title: '我的订单', requiresAuth: true }
},
{
  path: '/profile',
  name: 'Profile',
  component: ProfilePage,
  meta: { title: '个人中心', requiresAuth: true }
}
```

### 3.2 管理员端路由
```javascript
{
  path: '/admin/login',
  name: 'AdminLogin',
  component: AdminLoginPage,
  meta: { title: '管理员登录', requiresAdminGuest: true }
},
{
  path: '/admin',
  name: 'AdminDashboard',
  component: AdminDashboard,
  meta: { title: '管理后台', requiresAdmin: true }
},
{
  path: '/admin/fruit',
  name: 'AdminFruitManage',
  component: AdminFruitManage,
  meta: { title: '水果管理', requiresAdmin: true }
},
{
  path: '/admin/order',
  name: 'AdminOrderManage',
  component: AdminOrderManage,
  meta: { title: '订单管理', requiresAdmin: true }
}
```

## 四、状态管理设计

### 4.1 用户状态 (stores/user.js)
```javascript
{
  user: null,              // 用户信息
  token: null,             // 认证令牌
  isLoggedIn: false        // 登录状态
}
```

### 4.2 购物车状态 (stores/cart.js)
```javascript
{
  items: [],               // 购物车商品列表
  totalPrice: 0            // 总价
}
```

### 4.3 管理员状态 (stores/admin.js)
```javascript
{
  admin: null,             // 管理员信息
  token: null,             // 认证令牌
  isLoggedIn: false        // 登录状态
}
```

## 五、API 接口设计

### 5.1 用户相关 API
- `POST /api/user/register` - 用户注册
- `POST /api/user/login` - 用户登录
- `GET /api/user/info` - 获取用户信息
- `PUT /api/user/update` - 更新用户信息

### 5.2 水果相关 API
- `GET /api/fruit/list` - 获取水果列表
- `GET /api/fruit/category/{category}` - 按分类获取
- `GET /api/fruit/{id}` - 获取水果详情
- `POST /api/fruit/admin/add` - 添加水果（管理员）
- `PUT /api/fruit/admin/{id}` - 更新水果（管理员）
- `DELETE /api/fruit/admin/{id}` - 删除水果（管理员）
- `PUT /api/fruit/admin/{id}/status` - 更新上下架状态（管理员）

### 5.3 购物车相关 API
- `GET /api/cart/list` - 获取购物车列表
- `POST /api/cart/add` - 添加到购物车
- `PUT /api/cart/update` - 更新购物车
- `DELETE /api/cart/delete/{id}` - 删除购物车项
- `DELETE /api/cart/clear` - 清空购物车

### 5.4 订单相关 API
- `POST /api/order/create` - 创建订单
- `GET /api/order/list` - 获取订单列表
- `GET /api/order/{id}` - 获取订单详情
- `PUT /api/order/{id}/status` - 更新订单状态
- `GET /api/order/admin/list` - 获取所有订单（管理员）
- `PUT /api/order/admin/{id}/status` - 更新订单状态（管理员）

### 5.5 管理员相关 API
- `POST /api/admin/login` - 管理员登录
- `GET /api/admin/{id}` - 获取管理员信息

## 六、UI/UX 设计原则

### 6.1 设计风格
- 现代化、简洁明了的界面
- 响应式设计，支持移动端和桌面端
- 统一的色彩方案和组件风格
- 清晰的视觉层次和导航结构

### 6.2 用户体验
- 快速加载和响应
- 清晰的操作提示和反馈
- 友好的错误处理
- 直观的操作流程

### 6.3 组件使用
- 使用 Element Plus 组件库
- 统一的表单验证
- 统一的加载状态
- 统一的消息提示

## 七、安全设计

### 7.1 认证授权
- JWT Token 认证
- 路由守卫保护
- API 请求拦截器添加 Token
- 自动登录状态恢复

### 7.2 数据安全
- 敏感信息加密传输
- XSS 防护
- CSRF 防护
- 输入验证和过滤

## 八、性能优化

### 8.1 代码优化
- 路由懒加载
- 组件按需加载
- 代码分割
- Tree Shaking

### 8.2 资源优化
- 图片懒加载
- 资源压缩
- CDN 加速
- 缓存策略

## 九、开发规范

### 9.1 代码规范
- 使用 `<script setup>` 语法糖
- 组件命名：页面组件 `XxxPage.vue`，公共组件 `XxxComponent.vue`
- 统一的代码格式和注释

### 9.2 文件组织
- 按功能模块组织文件
- 公共组件和工具函数复用
- 统一的 API 调用方式

## 十、测试和部署

### 10.1 开发环境
```bash
npm run dev
```

### 10.2 生产构建
```bash
npm run build
```

### 10.3 环境配置
- 开发环境：`.env.development`
- 生产环境：`.env.production`


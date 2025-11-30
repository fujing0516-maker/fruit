# 路由冲突修复说明

## 问题原因

项目中存在**两套前端系统**，导致路由冲突：

### 旧系统（已删除）
- `src/main.ts` - TypeScript 入口文件
- `src/router/index.ts` - 旧路由配置（路径错误：`../../vue/src/pages/`）
- `src/router.js` - 旧路由文件
- `src/views/LoginView.vue` - 旧登录页面（显示"欢迎回来"、"手机号/邮箱"）
- `src/views/RegisterView.vue` - 旧注册页面

### 新系统（正在使用）
- `src/main.js` - JavaScript 入口文件 ✅
- `src/router/index.js` - 新路由配置 ✅
- `src/pages/LoginPage.vue` - 新登录页面 ✅
- `src/pages/RegisterPage.vue` - 新注册页面 ✅

## 修复操作

已删除以下冲突文件：
1. ✅ `src/router/index.ts` - 旧路由配置
2. ✅ `src/main.ts` - 旧入口文件
3. ✅ `src/router.js` - 旧路由文件
4. ✅ `src/views/LoginView.vue` - 旧登录页面
5. ✅ `src/views/RegisterView.vue` - 旧注册页面
6. ✅ `src/views/` - 旧视图目录

## 当前配置

### 入口文件
- `index.html` → `src/main.js` ✅

### 路由配置
- `src/main.js` → `import router from './router'` ✅
- `src/router/index.js` → 正确的路由配置 ✅

### 登录页面
- `/login` → `src/pages/LoginPage.vue` ✅
- 显示："用户登录"、"欢迎回来！"、"请输入用户名"

### 首页
- `/` → `src/pages/HomePage.vue` ✅
- 显示：横幅、搜索、分类、商品列表

## 验证步骤

1. **重启开发服务器**
   ```bash
   cd web
   npm run dev
   ```

2. **访问首页**
   - 访问：http://localhost:5173/
   - 应该看到：横幅"校园水果点单系统"、搜索栏、分类标签、商品列表

3. **访问登录页**
   - 访问：http://localhost:5173/login
   - 应该看到：渐变背景、白色卡片、"用户登录"标题、"欢迎回来！"副标题

4. **检查路由**
   - 所有路由应该正常工作
   - 404 页面已配置

## 如果问题仍然存在

1. **清除浏览器缓存**
   - 按 `Ctrl + Shift + Delete` 清除缓存
   - 或使用无痕模式访问

2. **重启开发服务器**
   ```bash
   # 停止当前服务器（Ctrl+C）
   cd web
   npm run dev
   ```

3. **检查控制台错误**
   - 打开浏览器开发者工具（F12）
   - 查看 Console 标签页是否有错误

4. **检查网络请求**
   - 查看 Network 标签页
   - 确认 API 请求是否正常

## 当前路由列表

### 用户端路由
- `/` - 首页
- `/login` - 登录页
- `/register` - 注册页
- `/category/:category?` - 分类页
- `/detail/:id` - 商品详情
- `/cart` - 购物车（需登录）
- `/checkout` - 结算页（需登录）
- `/orders` - 订单列表（需登录）
- `/profile` - 个人中心（需登录）

### 管理员路由
- `/admin/login` - 管理员登录
- `/admin` - 管理后台（需管理员登录）
- `/admin/fruit` - 水果管理（需管理员登录）
- `/admin/order` - 订单管理（需管理员登录）

### 其他
- `/:pathMatch(.*)*` - 404 页面

## 注意事项

- 确保只使用 `src/main.js` 作为入口文件
- 确保只使用 `src/router/index.js` 作为路由配置
- 所有页面都在 `src/pages/` 目录下
- 不要创建新的 `views/` 目录或 `router.js` 文件


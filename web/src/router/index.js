import { createRouter, createWebHistory } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { useAdminStore } from '@/stores/admin'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('@/pages/HomePage.vue'),
    meta: { title: '首页' }
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/pages/LoginPage.vue'),
    meta: { title: '登录', requiresGuest: true, noLayout: true }
  },
  {
    path: '/register',
    name: 'Register',
    component: () => import('@/pages/RegisterPage.vue'),
    meta: { title: '注册', requiresGuest: true, noLayout: true }
  },
  {
    path: '/category/:category?',
    name: 'Category',
    component: () => import('@/pages/CategoryPage.vue'),
    meta: { title: '分类' }
  },
  {
    path: '/detail/:id',
    name: 'Detail',
    component: () => import('@/pages/DetailPage.vue'),
    meta: { title: '商品详情' }
  },
  {
    path: '/cart',
    name: 'Cart',
    component: () => import('@/pages/CartPage.vue'),
    meta: { title: '购物车', requiresAuth: true }
  },
  {
    path: '/checkout',
    name: 'Checkout',
    component: () => import('@/pages/CheckoutPage.vue'),
    meta: { title: '结算', requiresAuth: true }
  },
  {
    path: '/orders',
    name: 'Orders',
    component: () => import('@/pages/OrdersPage.vue'),
    meta: { title: '我的订单', requiresAuth: true }
  },
  {
    path: '/profile',
    name: 'Profile',
    component: () => import('@/pages/ProfilePage.vue'),
    meta: { title: '个人中心', requiresAuth: true }
  },
  // 管理员路由
  {
    path: '/admin/login',
    name: 'AdminLogin',
    component: () => import('@/pages/AdminLoginPage.vue'),
    meta: { title: '管理员登录', requiresAdminGuest: true, noLayout: true }
  },
  {
    path: '/admin',
    name: 'AdminDashboard',
    component: () => import('@/pages/AdminDashboard.vue'),
    meta: { title: '管理后台', requiresAdmin: true }
  },
  {
    path: '/admin/fruit',
    name: 'AdminFruitManage',
    component: () => import('@/pages/AdminFruitManage.vue'),
    meta: { title: '水果管理', requiresAdmin: true }
  },
  {
    path: '/admin/order',
    name: 'AdminOrderManage',
    component: () => import('@/pages/AdminOrderManage.vue'),
    meta: { title: '订单管理', requiresAdmin: true }
  },
  // 404 路由 - 必须放在最后
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/pages/NotFoundPage.vue'),
    meta: { title: '页面未找到' }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 路由守卫
router.beforeEach((to, from, next) => {
  const userStore = useUserStore()
  const adminStore = useAdminStore()
  
  // 恢复用户状态
  if (!userStore.isLoggedIn) {
    userStore.restoreUserState()
  }

  // 恢复管理员状态
  if (!adminStore.isLoggedIn) {
    adminStore.restoreAdminState()
  }

  // 设置页面标题
  document.title = to.meta.title ? `${to.meta.title} - 校园水果点单系统` : '校园水果点单系统'

  // 管理员路由守卫
  if (to.path.startsWith('/admin')) {
    // 需要管理员登录的页面
    if (to.meta.requiresAdmin && !adminStore.isLoggedIn) {
      next({ name: 'AdminLogin', query: { redirect: to.fullPath } })
      return
    }
    // 需要未登录管理员的页面（如管理员登录页）
    if (to.meta.requiresAdminGuest && adminStore.isLoggedIn) {
      next({ name: 'AdminDashboard' })
      return
    }
    next()
    return
  }

  // 用户路由守卫
  // 需要登录的页面 - 如果未登录，自动跳转到登录页
  if (to.meta.requiresAuth && !userStore.isLoggedIn) {
    next({ name: 'Login', query: { redirect: to.fullPath } })
    return
  }

  // 需要未登录的页面（如登录页、注册页）
  if (to.meta.requiresGuest && userStore.isLoggedIn) {
    next({ name: 'Home' })
    return
  }

  next()
})

export default router


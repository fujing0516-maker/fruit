<template>
  <div id="app">
    <!-- 管理员页面显示管理员导航栏 -->
    <AdminHeader v-if="isAdminPage && !route.meta.noLayout" />
    <!-- 客户端页面显示客户端导航栏 -->
    <SiteHeader v-else-if="showLayout" />
    
    <main class="main-content" :class="{ 'no-layout': !showLayout && !isAdminPage, 'admin-layout': isAdminPage }">
      <router-view />
    </main>
    
    <!-- 只有客户端页面显示footer，管理员页面不显示 -->
    <SiteFooter v-if="showLayout && !isAdminPage" />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import SiteHeader from '@/components/SiteHeader.vue'
import SiteFooter from '@/components/SiteFooter.vue'
import AdminHeader from '@/components/AdminHeader.vue'

const route = useRoute()

// 判断是否是管理员页面
const isAdminPage = computed(() => {
  return route.path.startsWith('/admin') && route.path !== '/admin/login'
})

// 判断是否显示布局（header和footer）
// 登录页、注册页、管理员登录页不显示header和footer
const showLayout = computed(() => {
  // 如果路由meta中明确指定noLayout，则不显示
  if (route.meta.noLayout === true) {
    return false
  }
  // 登录相关页面不显示布局
  if (route.path === '/login' || route.path === '/register' || route.path === '/admin/login') {
    return false
  }
  return true
})
</script>

<style>
/* 全局样式已在 main.js 中引入 global.css */
.main-content {
  flex: 1;
  min-height: calc(100vh - 140px);
}

.main-content.no-layout {
  min-height: 100vh;
  padding: 0;
}

.main-content.admin-layout {
  min-height: calc(100vh - 60px);
  background: #f5f5f5;
}
</style>

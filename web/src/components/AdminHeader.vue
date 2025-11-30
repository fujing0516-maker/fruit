<template>
  <header class="admin-header">
    <div class="container">
      <div class="header-content">
        <div class="logo" @click="$router.push('/admin')">
          <h1>管理后台</h1>
        </div>
        <nav class="nav-menu">
          <router-link to="/admin" class="nav-item">仪表盘</router-link>
          <router-link to="/admin/fruit" class="nav-item">水果管理</router-link>
          <router-link to="/admin/order" class="nav-item">订单管理</router-link>
        </nav>
        <div class="header-actions">
          <span class="admin-name">欢迎，{{ adminStore.adminName || '管理员' }}</span>
          <el-button type="text" @click="handleLogout">退出登录</el-button>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { useAdminStore } from '@/stores/admin'

const router = useRouter()
const adminStore = useAdminStore()

// 退出登录
const handleLogout = async () => {
  try {
    await ElMessageBox.confirm('确定要退出登录吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    adminStore.logout()
    ElMessage.success('已退出登录')
    router.push('/admin/login')
  } catch {
    // 用户取消
  }
}
</script>

<style scoped>
.admin-header {
  background: #fff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 1000;
  border-bottom: 1px solid #e4e7ed;
}

.container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 20px;
}

.header-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 60px;
}

.logo {
  cursor: pointer;
}

.logo h1 {
  margin: 0;
  font-size: 20px;
  font-weight: 600;
  color: #409eff;
  transition: all 0.3s;
}

.logo:hover h1 {
  color: #66b1ff;
}

.nav-menu {
  display: flex;
  gap: 30px;
  flex: 1;
  margin-left: 40px;
}

.nav-item {
  text-decoration: none;
  color: #606266;
  font-size: 14px;
  padding: 8px 0;
  transition: color 0.3s;
  position: relative;
}

.nav-item:hover {
  color: #409eff;
}

.nav-item.router-link-active {
  color: #409eff;
  font-weight: 500;
}

.nav-item.router-link-active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: #409eff;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 15px;
}

.admin-name {
  color: #606266;
  font-size: 14px;
}
</style>


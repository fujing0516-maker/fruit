<template>
  <div class="profile-page">
    <div class="container">
      <div class="page-header">
        <h2>个人中心</h2>
        <el-breadcrumb separator="/">
          <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
          <el-breadcrumb-item>个人中心</el-breadcrumb-item>
        </el-breadcrumb>
      </div>
      <div class="profile-content">
        <el-card>
          <template #header>
            <span>个人信息</span>
          </template>
          <el-form :model="userForm" label-width="100px" v-loading="loading">
            <el-form-item label="用户名">
              <el-input v-model="userForm.username" disabled />
            </el-form-item>
            <el-form-item label="昵称">
              <el-input v-model="userForm.nickname" placeholder="请输入昵称" />
            </el-form-item>
            <el-form-item label="手机号">
              <el-input v-model="userForm.phone" placeholder="请输入手机号" />
            </el-form-item>
            <el-form-item label="邮箱">
              <el-input v-model="userForm.email" placeholder="请输入邮箱" />
            </el-form-item>
            <el-form-item label="地址">
              <el-input v-model="userForm.address" placeholder="请输入地址" />
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="updateProfile" :loading="saving">
                保存修改
              </el-button>
            </el-form-item>
          </el-form>
        </el-card>

        <el-card style="margin-top: 20px">
          <template #header>
            <span>操作</span>
          </template>
          <el-button type="danger" @click="handleLogout">退出登录</el-button>
        </el-card>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { useUserStore } from '@/stores/user'

const router = useRouter()
const userStore = useUserStore()

const loading = ref(false)
const saving = ref(false)

const userForm = reactive({
  username: '',
  nickname: '',
  phone: '',
  email: '',
  address: ''
})

// 加载用户信息
const loadUserInfo = async () => {
  if (!userStore.userId) return

  loading.value = true
  try {
    const result = await userStore.fetchUserInfo(userStore.userId)
    if (result.success && result.data) {
      Object.assign(userForm, {
        username: result.data.username || '',
        nickname: result.data.nickname || '',
        phone: result.data.phone || '',
        email: result.data.email || '',
        address: result.data.address || ''
      })
    }
  } catch (error) {
    ElMessage.error(error.message || '加载用户信息失败')
  } finally {
    loading.value = false
  }
}

// 更新个人信息
const updateProfile = async () => {
  if (!userStore.userId) return

  saving.value = true
  try {
    const result = await userStore.updateUserInfo(userStore.userId, userForm)
    if (result.success) {
      ElMessage.success(result.message || '更新成功')
    } else {
      ElMessage.error(result.message || '更新失败')
    }
  } catch (error) {
    ElMessage.error(error.message || '更新失败')
  } finally {
    saving.value = false
  }
}

// 退出登录
const handleLogout = async () => {
  try {
    await ElMessageBox.confirm('确定要退出登录吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    
    userStore.logout()
    ElMessage.success('已退出登录')
    router.push('/login')
  } catch (error) {
    // 用户取消
  }
}

onMounted(() => {
  if (!userStore.isLoggedIn) {
    userStore.restoreUserState()
  }
  if (userStore.isLoggedIn) {
    loadUserInfo()
  } else {
    router.push('/login')
  }
})
</script>

<style scoped>
.profile-page {
  min-height: 100vh;
  background: var(--bg-secondary);
  padding: 30px 0;
}

.container {
  max-width: 800px;
  margin: 0 auto;
  padding: 0 20px;
}

.page-header {
  margin-bottom: 24px;
}

.page-header h2 {
  margin: 0 0 12px 0;
  font-size: 28px;
  font-weight: 600;
  color: var(--text-primary);
}

.page-header .el-breadcrumb {
  font-size: 14px;
}

.profile-content {
  max-width: 600px;
}
</style>

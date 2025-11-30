<template>
  <div class="admin-dashboard">
    <div class="dashboard-content">
      <!-- 数据统计卡片 -->
      <div class="stats-grid">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon" style="background: #409eff;">
              <el-icon><ShoppingBag /></el-icon>
            </div>
            <div class="stat-info">
              <div class="stat-value">{{ stats.totalOrders }}</div>
              <div class="stat-label">总订单数</div>
            </div>
          </div>
        </el-card>

        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon" style="background: #67c23a;">
              <el-icon><Calendar /></el-icon>
            </div>
            <div class="stat-info">
              <div class="stat-value">{{ stats.todayOrders }}</div>
              <div class="stat-label">今日订单</div>
            </div>
          </div>
        </el-card>

        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon" style="background: #e6a23c;">
              <el-icon><Apple /></el-icon>
            </div>
            <div class="stat-info">
              <div class="stat-value">{{ stats.totalFruits }}</div>
              <div class="stat-label">水果总数</div>
            </div>
          </div>
        </el-card>

        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon" style="background: #f56c6c;">
              <el-icon><User /></el-icon>
            </div>
            <div class="stat-info">
              <div class="stat-value">{{ stats.totalUsers }}</div>
              <div class="stat-label">用户总数</div>
            </div>
          </div>
        </el-card>
      </div>

      <!-- 快捷操作 -->
      <el-card class="action-card">
        <template #header>
          <div class="card-header">
            <span>快捷操作</span>
          </div>
        </template>
        <div class="action-buttons">
          <el-button type="primary" @click="goToFruitManage">
            <el-icon><Plus /></el-icon>
            水果管理
          </el-button>
          <el-button type="success" @click="goToOrderManage">
            <el-icon><List /></el-icon>
            订单管理
          </el-button>
        </div>
      </el-card>

      <!-- 最近订单 -->
      <el-card class="recent-orders-card">
        <template #header>
          <div class="card-header">
            <span>最近订单</span>
            <el-button type="text" @click="goToOrderManage">查看全部</el-button>
          </div>
        </template>
        <el-table :data="recentOrders" v-loading="loading" style="width: 100%">
          <el-table-column prop="orderId" label="订单号" width="120" />
          <el-table-column prop="userId" label="用户ID" width="100" />
          <el-table-column prop="totalPrice" label="金额" width="120">
            <template #default="{ row }">
              ¥{{ formatPrice(row.totalPrice) }}
            </template>
          </el-table-column>
          <el-table-column prop="orderStatus" label="状态" width="120">
            <template #default="{ row }">
              <el-tag :type="getOrderStatusType(row.orderStatus)">
                {{ row.orderStatus }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="createTime" label="创建时间" />
        </el-table>
      </el-card>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { ShoppingBag, Calendar, Apple, User, Plus, List } from '@element-plus/icons-vue'
import { useAdminStore } from '@/stores/admin'
import { adminOrderApi, adminFruitApi } from '@/api'
import { formatPrice, getOrderStatusColor } from '@/utils'

const router = useRouter()
const adminStore = useAdminStore()

const loading = ref(false)
const stats = ref({
  totalOrders: 0,
  todayOrders: 0,
  totalFruits: 0,
  totalUsers: 0
})
const recentOrders = ref([])

// 获取统计数据
const fetchStats = async () => {
  try {
    // 获取订单数据
    const orders = await adminOrderApi.getAllOrders()
    if (orders.data) {
      const orderList = orders.data
      stats.value.totalOrders = orderList.length
      
      // 计算今日订单
      const today = new Date().toISOString().split('T')[0]
      stats.value.todayOrders = orderList.filter(order => {
        const orderDate = new Date(order.createTime).toISOString().split('T')[0]
        return orderDate === today
      }).length
      
      // 获取最近订单
      recentOrders.value = orderList
        .sort((a, b) => new Date(b.createTime) - new Date(a.createTime))
        .slice(0, 10)
    }

    // 获取水果总数（包括下架的）
    try {
      const fruits = await adminFruitApi.getAllFruits()
      if (fruits.data) {
        stats.value.totalFruits = fruits.data.length
      }
    } catch (error) {
      // 如果获取失败，使用默认值
      stats.value.totalFruits = 0
    }

    // 用户总数暂时设为0（需要后端提供API）
    stats.value.totalUsers = 0
  } catch (error) {
    console.error('获取统计数据失败:', error)
  }
}

const getOrderStatusType = (status) => {
  return getOrderStatusColor(status)
}

const goToFruitManage = () => {
  router.push('/admin/fruit')
}

const goToOrderManage = () => {
  router.push('/admin/order')
}


onMounted(() => {
  if (!adminStore.isLoggedIn) {
    adminStore.restoreAdminState()
    if (!adminStore.isLoggedIn) {
      router.push('/admin/login')
      return
    }
  }
  fetchStats()
})
</script>

<style scoped>
.admin-dashboard {
  min-height: 100vh;
  background: #f5f5f5;
  padding: 20px;
}

.dashboard-content {
  max-width: 1400px;
  margin: 0 auto;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  margin-bottom: 20px;
}

.stat-card {
  border-radius: 8px;
}

.stat-content {
  display: flex;
  align-items: center;
  gap: 20px;
}

.stat-icon {
  width: 60px;
  height: 60px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 24px;
}

.stat-info {
  flex: 1;
}

.stat-value {
  font-size: 32px;
  font-weight: bold;
  color: #333;
  margin-bottom: 5px;
}

.stat-label {
  font-size: 14px;
  color: #666;
}

.action-card {
  margin-bottom: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: bold;
}

.action-buttons {
  display: flex;
  gap: 15px;
}

.recent-orders-card {
  margin-bottom: 20px;
}
</style>


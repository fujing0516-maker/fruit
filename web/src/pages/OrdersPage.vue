<template>
  <div class="orders-page">
    <div class="container">
      <div class="page-header">
        <h2>我的订单</h2>
        <el-breadcrumb separator="/">
          <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
          <el-breadcrumb-item>我的订单</el-breadcrumb-item>
        </el-breadcrumb>
      </div>
      <div v-loading="loading">
        <div v-if="orders.length > 0">
          <el-table :data="orders" style="width: 100%">
            <el-table-column prop="orderId" label="订单号" width="120" />
            <el-table-column label="订单状态" width="120">
              <template #default="{ row }">
                <el-tag :type="getStatusType(row.orderStatus)">
                  {{ row.orderStatus }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="totalPrice" label="订单金额" width="120" align="right">
              <template #default="{ row }">¥{{ formatPrice(row.totalPrice) }}</template>
            </el-table-column>
            <el-table-column prop="paymentMethod" label="支付方式" width="120" />
            <el-table-column prop="address" label="收货地址" min-width="200" />
            <el-table-column prop="phone" label="联系电话" width="130" />
            <el-table-column prop="createTime" label="创建时间" width="180">
              <template #default="{ row }">
                {{ formatDate(row.createTime) }}
              </template>
            </el-table-column>
          </el-table>
        </div>
        <el-empty v-else description="暂无订单" :image-size="200">
          <el-button type="primary" @click="$router.push('/')">去购物</el-button>
        </el-empty>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { orderApi } from '@/api'
import { useUserStore } from '@/stores/user'
import { formatDate, formatPrice } from '@/utils'

const router = useRouter()
const userStore = useUserStore()

const loading = ref(false)
const orders = ref([])

// 获取订单列表
const fetchOrders = async () => {
  if (!userStore.userId) return

  loading.value = true
  try {
    const response = await orderApi.getUserOrders(userStore.userId)
    orders.value = response.data || []
  } catch (error) {
    ElMessage.error(error.message || '获取订单列表失败')
  } finally {
    loading.value = false
  }
}

// 获取状态类型
const getStatusType = (status) => {
  const statusMap = {
    '待支付': 'warning',
    '已支付': 'success',
    '已完成': 'info',
    '已取消': 'danger'
  }
  return statusMap[status] || ''
}

onMounted(() => {
  if (!userStore.isLoggedIn) {
    userStore.restoreUserState()
  }
  if (userStore.isLoggedIn) {
    fetchOrders()
  } else {
    router.push('/login')
  }
})
</script>

<style scoped>
.orders-page {
  min-height: 100vh;
  background: var(--bg-secondary);
  padding: 30px 0;
}

.container {
  max-width: 1200px;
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
</style>

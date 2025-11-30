<template>
  <div class="admin-order-manage">
    <div class="page-header">
      <h1>订单管理</h1>
      <div class="header-actions">
        <el-button @click="goBack">返回</el-button>
      </div>
    </div>

    <el-card>
      <!-- 筛选 -->
      <div class="filter-section">
        <el-select
          v-model="statusFilter"
          placeholder="订单状态"
          style="width: 200px; margin-right: 15px;"
          clearable
          @change="handleFilter"
        >
          <el-option label="待支付" value="待支付" />
          <el-option label="已支付" value="已支付" />
          <el-option label="已完成" value="已完成" />
          <el-option label="已取消" value="已取消" />
        </el-select>
        <el-input
          v-model="searchKeyword"
          placeholder="搜索订单号或用户ID..."
          style="width: 300px;"
          clearable
          @input="handleFilter"
        >
          <template #prefix>
            <el-icon><Search /></el-icon>
          </template>
        </el-input>
      </div>

      <!-- 订单列表表格 -->
      <el-table :data="filteredOrders" v-loading="loading" style="width: 100%; margin-top: 20px;">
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
        <el-table-column prop="paymentMethod" label="支付方式" width="120" />
        <el-table-column prop="address" label="收货地址" min-width="200" />
        <el-table-column prop="phone" label="联系电话" width="130" />
        <el-table-column prop="createTime" label="创建时间" width="180">
          <template #default="{ row }">
            {{ formatDate(row.createTime) }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="{ row }">
            <el-button
              v-if="row.orderStatus === '待支付'"
              size="small"
              type="success"
              @click="updateOrderStatus(row, '已支付')"
            >
              确认支付
            </el-button>
            <el-button
              v-if="row.orderStatus === '已支付'"
              size="small"
              type="primary"
              @click="updateOrderStatus(row, '已完成')"
            >
              确认发货
            </el-button>
            <el-button
              v-if="row.orderStatus !== '已取消' && row.orderStatus !== '已完成'"
              size="small"
              type="danger"
              @click="updateOrderStatus(row, '已取消')"
            >
              取消订单
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Search } from '@element-plus/icons-vue'
import { useAdminStore } from '@/stores/admin'
import { adminOrderApi } from '@/api'
import { formatPrice, formatDate, getOrderStatusColor } from '@/utils'

const router = useRouter()
const adminStore = useAdminStore()

const loading = ref(false)
const orders = ref([])
const searchKeyword = ref('')
const statusFilter = ref('')

const filteredOrders = computed(() => {
  let result = orders.value

  if (statusFilter.value) {
    result = result.filter(order => order.orderStatus === statusFilter.value)
  }

  if (searchKeyword.value) {
    const keyword = searchKeyword.value.toLowerCase()
    result = result.filter(order =>
      String(order.orderId).includes(keyword) ||
      String(order.userId).includes(keyword)
    )
  }

  return result
})

// 获取所有订单
const fetchOrders = async () => {
  loading.value = true
  try {
    const response = await adminOrderApi.getAllOrders()
    orders.value = response.data || []
  } catch (error) {
    ElMessage.error('获取订单列表失败')
  } finally {
    loading.value = false
  }
}

const handleFilter = () => {
  // 筛选逻辑已在 computed 中处理
}

const getOrderStatusType = (status) => {
  return getOrderStatusColor(status)
}

const updateOrderStatus = async (order, newStatus) => {
  try {
    const actionText = {
      '已支付': '确认支付',
      '已完成': '确认发货',
      '已取消': '取消订单'
    }[newStatus] || '更新状态'

    await ElMessageBox.confirm(
      `确定要${actionText}吗？`,
      '提示',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }
    )

    await adminOrderApi.updateOrderStatus(order.orderId, newStatus)
    ElMessage.success('操作成功')
    fetchOrders()
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error(error.message || '操作失败')
    }
  }
}

const goBack = () => {
  router.push('/admin')
}

onMounted(() => {
  if (!adminStore.isLoggedIn) {
    adminStore.restoreAdminState()
    if (!adminStore.isLoggedIn) {
      router.push('/admin/login')
      return
    }
  }
  fetchOrders()
})
</script>

<style scoped>
.admin-order-manage {
  min-height: 100vh;
  background: #f5f5f5;
  padding: 20px;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  background: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.page-header h1 {
  margin: 0;
  color: #333;
  font-size: 24px;
}

.filter-section {
  display: flex;
  align-items: center;
  margin-bottom: 20px;
}
</style>


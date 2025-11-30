<template>
  <div class="checkout-page">
    <div class="container">
      <div class="page-header">
        <h2>订单结算</h2>
        <el-breadcrumb separator="/">
          <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
          <el-breadcrumb-item :to="{ path: '/cart' }">购物车</el-breadcrumb-item>
          <el-breadcrumb-item>订单结算</el-breadcrumb-item>
        </el-breadcrumb>
      </div>
      <div class="checkout-content">
        <div class="order-info">
          <h3>收货信息</h3>
          <el-form :model="orderForm" label-width="100px">
            <el-form-item label="收货地址">
              <el-input v-model="orderForm.address" placeholder="请输入收货地址" />
            </el-form-item>
            <el-form-item label="联系电话">
              <el-input v-model="orderForm.phone" placeholder="请输入联系电话" />
            </el-form-item>
            <el-form-item label="支付方式">
              <el-radio-group v-model="orderForm.paymentMethod">
                <el-radio label="微信支付">微信支付</el-radio>
                <el-radio label="支付宝支付">支付宝支付</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-form>

          <h3>订单商品</h3>
          <el-table :data="cartStore.cartItems" style="width: 100%">
            <el-table-column label="商品" prop="name" />
            <el-table-column label="单价" prop="price">
              <template #default="{ row }">¥{{ row.price }}</template>
            </el-table-column>
            <el-table-column label="数量" prop="quantity" />
            <el-table-column label="小计">
              <template #default="{ row }">
                ¥{{ (row.price * row.quantity).toFixed(2) }}
              </template>
            </el-table-column>
          </el-table>
        </div>

        <div class="order-summary">
          <h3>订单汇总</h3>
          <div class="summary-item">
            <span>商品总数：</span>
            <span>{{ cartStore.totalCount }} 件</span>
          </div>
          <div class="summary-item">
            <span>商品总价：</span>
            <span>¥{{ cartStore.totalPrice.toFixed(2) }}</span>
          </div>
          <div class="summary-item total">
            <span>应付总额：</span>
            <span class="price">¥{{ cartStore.totalPrice.toFixed(2) }}</span>
          </div>
          <el-button
            type="primary"
            size="large"
            @click="submitOrder"
            :loading="submitting"
            style="width: 100%; margin-top: 20px"
          >
            提交订单
          </el-button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { orderApi } from '@/api'
import { useCartStore } from '@/stores/cart'
import { useUserStore } from '@/stores/user'

const router = useRouter()
const cartStore = useCartStore()
const userStore = useUserStore()

const submitting = ref(false)

const orderForm = reactive({
  address: '',
  phone: '',
  paymentMethod: '微信支付'
})

// 加载用户信息，填充默认地址和电话
const loadUserInfo = async () => {
  if (userStore.userId) {
    try {
      const result = await userStore.fetchUserInfo(userStore.userId)
      if (result.success && result.data) {
        orderForm.address = result.data.address || ''
        orderForm.phone = result.data.phone || ''
      }
    } catch (error) {
      // 静默失败，不影响结算流程
    }
  }
}

// 提交订单
const submitOrder = async () => {
  if (!orderForm.address) {
    ElMessage.warning('请输入收货地址')
    return
  }
  if (!orderForm.phone) {
    ElMessage.warning('请输入联系电话')
    return
  }
  if (cartStore.cartItems.length === 0) {
    ElMessage.warning('购物车是空的')
    return
  }

  submitting.value = true
  try {
    const response = await orderApi.createOrder({
      userId: userStore.userId,
      address: orderForm.address,
      phone: orderForm.phone,
      paymentMethod: orderForm.paymentMethod
    })
    
    ElMessage.success(response.msg || '订单创建成功')
    // 清空购物车
    await cartStore.clearCart(userStore.userId)
    // 跳转到订单列表
    router.push('/orders')
  } catch (error) {
    ElMessage.error(error.message || '创建订单失败')
  } finally {
    submitting.value = false
  }
}

onMounted(async () => {
  if (!userStore.isLoggedIn) {
    userStore.restoreUserState()
  }
  if (!userStore.isLoggedIn) {
    router.push('/login')
    return
  }

  // 加载用户信息，填充默认地址和电话
  await loadUserInfo()

  // 获取购物车列表
  await cartStore.fetchCartList(userStore.userId)
  
  if (cartStore.cartItems.length === 0) {
    ElMessage.warning('购物车是空的')
    router.push('/cart')
    return
  }
})
</script>

<style scoped>
.checkout-page {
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

.checkout-content {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 20px;
}

.order-info {
  background: white;
  padding: 20px;
  border-radius: 8px;
}

.order-info h3 {
  margin: 0 0 20px 0;
  color: #333;
  border-bottom: 2px solid #409eff;
  padding-bottom: 10px;
}

.order-summary {
  background: white;
  padding: 20px;
  border-radius: 8px;
  height: fit-content;
  position: sticky;
  top: 20px;
}

.order-summary h3 {
  margin: 0 0 20px 0;
  color: #333;
  border-bottom: 2px solid #409eff;
  padding-bottom: 10px;
}

.summary-item {
  display: flex;
  justify-content: space-between;
  margin-bottom: 15px;
  font-size: 14px;
}

.summary-item.total {
  font-size: 18px;
  font-weight: bold;
  padding-top: 15px;
  border-top: 1px solid #eee;
}

.summary-item.total .price {
  color: #f56c6c;
  font-size: 24px;
}

@media (max-width: 768px) {
  .checkout-content {
    grid-template-columns: 1fr;
  }
  
  .order-summary {
    position: static;
  }
}
</style>

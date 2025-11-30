<template>
  <div class="cart-page">
    <div class="container">
      <div class="page-header">
        <h2>购物车</h2>
        <el-breadcrumb separator="/">
          <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
          <el-breadcrumb-item>购物车</el-breadcrumb-item>
        </el-breadcrumb>
      </div>
      <div v-loading="loading">
        <div v-if="cartStore.cartItems.length > 0">
          <el-table :data="cartStore.cartItems" style="width: 100%">
            <el-table-column label="商品" width="350">
              <template #default="{ row }">
                <div class="product-info">
                  <img
                    :src="getImageUrl(row.image_url)"
                    :data-original-src="row.image_url"
                    :alt="row.name"
                    class="product-image"
                    referrerpolicy="no-referrer"
                    loading="lazy"
                    @error="handleImageError"
                  />
                  <div class="product-details">
                    <div class="product-name">{{ row.name }}</div>
                    <div class="product-price">¥{{ formatPrice(row.price) }}</div>
                  </div>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="单价" width="120" align="center">
              <template #default="{ row }">¥{{ formatPrice(row.price) }}</template>
            </el-table-column>
            <el-table-column label="数量" width="180" align="center">
              <template #default="{ row }">
                <el-input-number
                  v-model="row.quantity"
                  :min="1"
                  @change="updateQuantity(row)"
                  size="small"
                />
              </template>
            </el-table-column>
            <el-table-column label="小计" width="120" align="center">
              <template #default="{ row }">
                <span class="subtotal">¥{{ formatPrice(row.price * row.quantity) }}</span>
              </template>
            </el-table-column>
            <el-table-column label="操作" width="100" align="center">
              <template #default="{ row }">
                <el-button type="danger" size="small" @click="deleteItem(row.cartId)" text>
                  删除
                </el-button>
              </template>
            </el-table-column>
          </el-table>

          <div class="cart-summary">
            <div class="summary-info">
              <div class="total-count">共 {{ cartStore.totalCount }} 件商品</div>
              <div class="total-price">
                总计：<span class="price">¥{{ formatPrice(cartStore.totalPrice) }}</span>
              </div>
            </div>
            <div class="action-buttons">
              <el-button @click="clearCart">清空购物车</el-button>
              <el-button type="primary" size="large" @click="goToCheckout">
                去结算
              </el-button>
            </div>
          </div>
        </div>
        <el-empty v-else description="购物车是空的，快去选购吧！" :image-size="200">
          <el-button type="primary" @click="$router.push('/')">去购物</el-button>
        </el-empty>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { useCartStore } from '@/stores/cart'
import { useUserStore } from '@/stores/user'
import { getImageUrl, formatPrice } from '@/utils'

const router = useRouter()
const cartStore = useCartStore()
const userStore = useUserStore()

const loading = ref(false)

// 获取购物车列表
const fetchCartList = async () => {
  if (!userStore.userId) return

  loading.value = true
  try {
    await cartStore.fetchCartList(userStore.userId)
  } catch (error) {
    ElMessage.error(error.message || '获取购物车失败')
  } finally {
    loading.value = false
  }
}

// 更新数量
const updateQuantity = async (item) => {
  try {
    const result = await cartStore.updateCart(item.cartId, item.quantity)
    if (result.success) {
      ElMessage.success('更新成功')
    } else {
      ElMessage.error(result.message || '更新失败')
    }
  } catch (error) {
    ElMessage.error(error.message || '更新失败')
  }
}

// 删除商品
const deleteItem = async (cartId) => {
  try {
    await ElMessageBox.confirm('确定要删除这个商品吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })

    const result = await cartStore.deleteCart(cartId)
    if (result.success) {
      ElMessage.success('删除成功')
    } else {
      ElMessage.error(result.message || '删除失败')
    }
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error(error.message || '删除失败')
    }
  }
}

// 清空购物车
const clearCart = async () => {
  try {
    await ElMessageBox.confirm('确定要清空购物车吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })

    const result = await cartStore.clearCart(userStore.userId)
    if (result.success) {
      ElMessage.success('清空成功')
    } else {
      ElMessage.error(result.message || '清空失败')
    }
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error(error.message || '清空失败')
    }
  }
}

// 去结算
const goToCheckout = () => {
  if (cartStore.cartItems.length === 0) {
    ElMessage.warning('购物车是空的')
    return
  }
  router.push('/checkout')
}

// 图片加载错误处理
const handleImageError = (event) => {
  const img = event.target
  let originalSrc = img.getAttribute('data-original-src') || img.src
  
  // 如果当前是代理 URL，说明代理也失败了，直接显示占位图
  if (img.src.includes('/api/image/proxy')) {
    img.src = getImageUrl(null)
    img.style.opacity = '0.7'
    return
  }
  
  // 如果已经是占位图（SVG），就不再处理
  if (img.src.includes('data:image/svg+xml')) {
    return
  }
  
  // 记录原始 URL
  if (!img.getAttribute('data-original-src')) {
    img.setAttribute('data-original-src', originalSrc)
  }
  
  // 如果是无效的示例 URL，直接显示占位图
  if (originalSrc.includes('example.com') || originalSrc.includes('placeholder')) {
    img.src = getImageUrl(null)
    img.style.opacity = '0.7'
    return
  }
  
  // 尝试使用代理模式重试
  if (originalSrc && originalSrc.startsWith('http')) {
    const proxyUrl = getImageUrl(originalSrc, true)
    img.src = proxyUrl
    return
  }
  
  // 如果还是失败，显示占位图
  img.src = getImageUrl(null)
  img.style.opacity = '0.7'
}

onMounted(() => {
  if (!userStore.isLoggedIn) {
    userStore.restoreUserState()
  }
  if (userStore.isLoggedIn) {
    fetchCartList()
  } else {
    router.push('/login')
  }
})
</script>

<style scoped>
.cart-page {
  min-height: 100vh;
  background: var(--bg-secondary);
  padding: 30px 0;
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

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.container h2 {
  margin-bottom: 20px;
  color: #333;
  font-size: 24px;
}

.product-info {
  display: flex;
  align-items: center;
  gap: 15px;
}

.product-image {
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 8px;
  border: 1px solid #eee;
}

.product-details {
  flex: 1;
}

.product-name {
  font-weight: 500;
  margin-bottom: 8px;
  color: #333;
}

.product-price {
  color: #f56c6c;
  font-size: 16px;
  font-weight: 600;
}

.subtotal {
  color: #f56c6c;
  font-weight: 600;
  font-size: 16px;
}

.cart-summary {
  margin-top: 30px;
  background: white;
  padding: 25px;
  border-radius: 12px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
}

.summary-info {
  display: flex;
  align-items: center;
  gap: 40px;
}

.total-count {
  color: #666;
  font-size: 14px;
}

.total-price {
  font-size: 18px;
  color: #333;
}

.total-price .price {
  color: #f56c6c;
  font-size: 28px;
  font-weight: bold;
  margin-left: 10px;
}

.action-buttons {
  display: flex;
  gap: 15px;
}

@media (max-width: 768px) {
  .cart-summary {
    flex-direction: column;
    gap: 20px;
    align-items: stretch;
  }

  .summary-info {
    flex-direction: column;
    gap: 15px;
    align-items: flex-start;
  }

  .action-buttons {
    width: 100%;
  }

  .action-buttons .el-button {
    flex: 1;
  }
}
</style>

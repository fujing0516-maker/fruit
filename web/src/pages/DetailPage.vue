<template>
  <div class="detail-page">
    <div class="container" v-loading="loading">
      <div class="page-header">
        <el-breadcrumb separator="/" class="breadcrumb">
          <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
          <el-breadcrumb-item :to="{ path: '/category' }">分类</el-breadcrumb-item>
          <el-breadcrumb-item>{{ fruit?.name || '商品详情' }}</el-breadcrumb-item>
        </el-breadcrumb>
      </div>

      <div v-if="fruit" class="detail-content">
        <div class="fruit-image">
          <img 
            :src="getImageUrl(fruit.image_url)" 
            :data-original-src="fruit.image_url"
            :alt="fruit.name" 
            referrerpolicy="no-referrer"
            loading="lazy"
            @error="handleImageError" 
          />
        </div>
        <div class="fruit-details">
          <h1>{{ fruit.name }}</h1>
          <p class="title" v-if="fruit.title">{{ fruit.title }}</p>
          <div class="price-section">
            <span class="price">¥{{ formatPrice(fruit.price) }}</span>
            <span class="weight">/ {{ fruit.weight }}kg</span>
          </div>
          <div class="info-grid">
            <div class="info-item">
              <span class="label">产地：</span>
              <span>{{ fruit.origin }}</span>
            </div>
            <div class="info-item">
              <span class="label">库存：</span>
              <el-tag :type="fruit.stock > 10 ? 'success' : fruit.stock > 0 ? 'warning' : 'danger'">
                {{ fruit.stock > 0 ? `有货 (${fruit.stock}件)` : '已售罄' }}
              </el-tag>
            </div>
            <div class="info-item">
              <span class="label">分类：</span>
              <el-tag>{{ fruit.category }}</el-tag>
            </div>
          </div>
          <div class="description" v-if="fruit.description">
            <h3>商品描述</h3>
            <p>{{ fruit.description }}</p>
          </div>
          <div class="quantity-section">
            <span class="label">数量：</span>
            <el-input-number
              v-model="quantity"
              :min="1"
              :max="fruit.stock"
              :disabled="fruit.stock === 0"
            />
            <span class="stock-tip" v-if="fruit.stock > 0 && fruit.stock <= 10">
              仅剩{{ fruit.stock }}件
            </span>
          </div>
          <div class="action-buttons">
            <el-button
              type="primary"
              size="large"
              :disabled="fruit.stock === 0"
              @click="addToCart"
              :loading="addingToCart"
            >
              <el-icon><ShoppingCart /></el-icon>
              加入购物车
            </el-button>
            <el-button
              type="success"
              size="large"
              :disabled="fruit.stock === 0"
              @click="buyNow"
              :loading="addingToCart"
            >
              立即购买
            </el-button>
          </div>
        </div>
      </div>
      <el-empty v-else-if="!loading" description="商品不存在" />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { ShoppingCart } from '@element-plus/icons-vue'
import { fruitApi } from '@/api'
import { useCartStore } from '@/stores/cart'
import { useUserStore } from '@/stores/user'
import { getImageUrl, formatPrice } from '@/utils'

const route = useRoute()
const router = useRouter()
const cartStore = useCartStore()
const userStore = useUserStore()

const loading = ref(false)
const addingToCart = ref(false)
const fruit = ref(null)
const quantity = ref(1)

// 获取水果详情
const fetchFruitDetail = async () => {
  const id = route.params.id
  if (!id) return

  loading.value = true
  try {
    const response = await fruitApi.getFruitById(id)
    fruit.value = response.data
    quantity.value = 1
  } catch (error) {
    ElMessage.error(error.message || '获取商品详情失败')
  } finally {
    loading.value = false
  }
}

// 添加到购物车
const addToCart = async () => {
  if (!userStore.isLoggedIn) {
    ElMessage.warning('请先登录')
    router.push('/login')
    return
  }

  if (fruit.value.stock === 0) {
    ElMessage.warning('该商品已售罄')
    return
  }

  addingToCart.value = true
  try {
    const result = await cartStore.addToCart(userStore.userId, fruit.value.fruit_id, quantity.value)
    if (result.success) {
      ElMessage.success('已添加到购物车')
    } else {
      ElMessage.error(result.message || '添加失败')
    }
  } catch (error) {
    ElMessage.error(error.message || '添加失败')
  } finally {
    addingToCart.value = false
  }
}

// 立即购买
const buyNow = async () => {
  if (!userStore.isLoggedIn) {
    ElMessage.warning('请先登录')
    router.push('/login')
    return
  }

  if (fruit.value.stock === 0) {
    ElMessage.warning('该商品已售罄')
    return
  }

  // 先添加到购物车，然后跳转到结算页
  await addToCart()
  if (addingToCart.value === false) {
    router.push('/checkout')
  }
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
  fetchFruitDetail()
  if (!userStore.isLoggedIn) {
    userStore.restoreUserState()
  }
})
</script>

<style scoped>
.detail-page {
  min-height: 100vh;
  background: var(--bg-secondary);
  padding: 30px 0;
}

.page-header {
  margin-bottom: 24px;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.breadcrumb {
  margin-bottom: 20px;
}

.detail-content {
  background: white;
  border-radius: 12px;
  padding: 40px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 50px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
}

.fruit-image {
  width: 100%;
  aspect-ratio: 1;
  overflow: hidden;
  border-radius: 12px;
  background: #f0f0f0;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.fruit-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.fruit-details h1 {
  font-size: 32px;
  margin: 0 0 10px 0;
  color: #333;
  font-weight: 600;
}

.fruit-details .title {
  color: #666;
  font-size: 18px;
  margin: 0 0 25px 0;
  line-height: 1.5;
}

.price-section {
  margin-bottom: 30px;
  padding-bottom: 20px;
  border-bottom: 2px solid #f0f0f0;
}

.price {
  color: #f56c6c;
  font-size: 36px;
  font-weight: bold;
}

.weight {
  color: #999;
  font-size: 18px;
  margin-left: 10px;
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  margin-bottom: 30px;
}

.info-item {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
}

.info-item .label {
  color: #666;
  font-weight: 500;
}

.description {
  margin: 30px 0;
  padding-top: 20px;
  border-top: 1px solid #eee;
}

.description h3 {
  font-size: 18px;
  margin-bottom: 15px;
  color: #333;
}

.description p {
  color: #666;
  line-height: 1.8;
  font-size: 14px;
}

.quantity-section {
  margin: 30px 0;
  display: flex;
  align-items: center;
  gap: 15px;
}

.quantity-section .label {
  font-weight: 500;
  font-size: 16px;
}

.stock-tip {
  color: #f56c6c;
  font-size: 14px;
}

.action-buttons {
  display: flex;
  gap: 15px;
  margin-top: 40px;
}

.action-buttons .el-button {
  flex: 1;
  height: 50px;
  font-size: 16px;
}

@media (max-width: 768px) {
  .detail-content {
    grid-template-columns: 1fr;
    gap: 30px;
    padding: 20px;
  }

  .info-grid {
    grid-template-columns: 1fr;
  }

  .action-buttons {
    flex-direction: column;
  }
}
</style>

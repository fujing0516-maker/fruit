<template>
  <div class="category-page">
    <div class="container">
      <h2>{{ categoryName || '所有分类' }}</h2>
      <div class="fruit-list" v-loading="loading">
        <div
          v-for="fruit in fruits"
          :key="fruit.fruit_id"
          class="fruit-card"
          @click="goToDetail(fruit.fruit_id)"
        >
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
          <div class="fruit-info">
            <h3>{{ fruit.name }}</h3>
            <p class="title" v-if="fruit.title">{{ fruit.title }}</p>
            <p class="origin">产地：{{ fruit.origin }}</p>
            <div class="price-info">
              <span class="price">¥{{ fruit.price }}</span>
              <span class="weight">/ {{ fruit.weight }}kg</span>
            </div>
            <el-button type="primary" size="small" @click.stop="addToCart(fruit)">
              加入购物车
            </el-button>
          </div>
        </div>
      </div>
      <el-empty v-if="!loading && fruits.length === 0" description="该分类下暂无水果" />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { fruitApi } from '@/api'
import { useCartStore } from '@/stores/cart'
import { useUserStore } from '@/stores/user'
import { getImageUrl, formatPrice } from '@/utils'

const route = useRoute()
const router = useRouter()
const cartStore = useCartStore()
const userStore = useUserStore()

const loading = ref(false)
const fruits = ref([])
const categoryName = ref('')

// 获取分类水果
const fetchCategoryFruits = async () => {
  const category = route.params.category
  categoryName.value = category || '所有分类'
  
  loading.value = true
  try {
    if (category) {
      const response = await fruitApi.getFruitsByCategory(category)
      fruits.value = response.data || []
    } else {
      const response = await fruitApi.getFruitList()
      fruits.value = response.data || []
    }
  } catch (error) {
    ElMessage.error(error.message || '获取水果列表失败')
  } finally {
    loading.value = false
  }
}

// 跳转到详情页
const goToDetail = (id) => {
  router.push(`/detail/${id}`)
}

// 添加到购物车
const addToCart = async (fruit) => {
  if (!userStore.isLoggedIn) {
    ElMessage.warning('请先登录')
    router.push('/login')
    return
  }

  try {
    const result = await cartStore.addToCart(userStore.userId, fruit.fruit_id, 1)
    if (result.success) {
      ElMessage.success('已添加到购物车')
    } else {
      ElMessage.error(result.message || '添加失败')
    }
  } catch (error) {
    ElMessage.error(error.message || '添加失败')
  }
}

// 图片加载错误处理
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
  fetchCategoryFruits()
  if (!userStore.isLoggedIn) {
    userStore.restoreUserState()
  }
})

// 监听路由参数变化
watch(() => route.params.category, () => {
  fetchCategoryFruits()
})
</script>

<style scoped>
.category-page {
  min-height: 100vh;
  background: var(--bg-secondary);
  padding: 30px 0;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.container h2 {
  margin-bottom: 20px;
  color: #333;
}

.fruit-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
}

.fruit-card {
  background: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  cursor: pointer;
  transition: transform 0.3s, box-shadow 0.3s;
}

.fruit-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
}

.fruit-image {
  width: 100%;
  height: 200px;
  overflow: hidden;
  background: #f0f0f0;
}

.fruit-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.fruit-info {
  padding: 15px;
}

.fruit-info h3 {
  margin: 0 0 8px 0;
  font-size: 18px;
  color: #333;
}

.fruit-info .title {
  color: #666;
  font-size: 14px;
  margin: 0 0 8px 0;
}

.fruit-info .origin {
  color: #999;
  font-size: 12px;
  margin: 0 0 10px 0;
}

.price-info {
  margin-bottom: 10px;
}

.price {
  color: #f56c6c;
  font-size: 20px;
  font-weight: bold;
}

.weight {
  color: #999;
  font-size: 12px;
  margin-left: 5px;
}
</style>

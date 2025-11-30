<template>
  <div class="home-page">
    <!-- 轮播图/横幅 -->
    <div class="banner">
      <div class="banner-content">
        <h1>校园水果点单系统</h1>
        <p>新鲜水果，快速送达</p>
        <el-button type="primary" size="large" @click="scrollToProducts">
          立即选购
        </el-button>
      </div>
    </div>

    <div class="container">
      <!-- 搜索栏 -->
      <div class="search-section">
        <el-input
          v-model="searchKeyword"
          placeholder="搜索水果..."
          clearable
          @input="handleSearch"
          class="search-input"
        >
          <template #prefix>
            <el-icon><Search /></el-icon>
          </template>
        </el-input>
      </div>

      <!-- 分类导航 -->
      <div class="category-nav" id="products">
        <el-tag
          v-for="category in categories"
          :key="category"
          :type="selectedCategory === category ? 'primary' : undefined"
          @click="selectCategory(category)"
          class="category-tag"
          effect="dark"
        >
          {{ category }}
        </el-tag>
      </div>

      <!-- 水果列表 -->
      <div class="fruit-list" v-loading="loading">
        <div
          v-for="fruit in filteredFruits"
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
            <div class="stock-badge" v-if="fruit.stock <= 10 && fruit.stock > 0">
              仅剩{{ fruit.stock }}件
            </div>
            <div class="sold-out" v-if="fruit.stock === 0">
              已售罄
            </div>
          </div>
          <div class="fruit-info">
            <h3>{{ fruit.name }}</h3>
            <p class="title" v-if="fruit.title">{{ fruit.title }}</p>
            <p class="origin">产地：{{ fruit.origin }}</p>
            <div class="price-info">
              <span class="price">¥{{ formatPrice(fruit.price) }}</span>
              <span class="weight">/ {{ fruit.weight }}kg</span>
            </div>
            <el-button
              type="primary"
              size="small"
              :disabled="fruit.stock === 0"
              @click.stop="addToCart(fruit)"
            >
              {{ fruit.stock === 0 ? '已售罄' : '加入购物车' }}
            </el-button>
          </div>
        </div>
      </div>

      <!-- 空状态 -->
      <el-empty
        v-if="!loading && filteredFruits.length === 0"
        description="暂无水果"
        :image-size="200"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { Search } from '@element-plus/icons-vue'
import { fruitApi } from '@/api'
import { useCartStore } from '@/stores/cart'
import { useUserStore } from '@/stores/user'
import { getImageUrl, formatPrice } from '@/utils'

const router = useRouter()
const cartStore = useCartStore()
const userStore = useUserStore()

const loading = ref(false)
const fruits = ref([])
const searchKeyword = ref('')
const categories = ref(['全部', '时令水果', '进口水果', '热带水果', '有机水果'])
const selectedCategory = ref('全部')

// 过滤后的水果列表
const filteredFruits = computed(() => {
  let result = fruits.value

  // 分类过滤
  if (selectedCategory.value !== '全部') {
    result = result.filter(fruit => fruit.category === selectedCategory.value)
  }

  // 搜索过滤
  if (searchKeyword.value) {
    const keyword = searchKeyword.value.toLowerCase()
    result = result.filter(fruit =>
      fruit.name.toLowerCase().includes(keyword) ||
      (fruit.title && fruit.title.toLowerCase().includes(keyword)) ||
      (fruit.description && fruit.description.toLowerCase().includes(keyword))
    )
  }

  return result
})

// 获取水果列表
const fetchFruits = async () => {
  loading.value = true
  try {
    const response = await fruitApi.getFruitList()
    // 响应拦截器已经处理了错误，这里直接使用 data
    fruits.value = response.data || []
  } catch (error) {
    ElMessage.error(error.message || '获取水果列表失败')
    fruits.value = []
  } finally {
    loading.value = false
  }
}

// 搜索处理
const handleSearch = () => {
  // 搜索逻辑已在 computed 中处理
}

// 选择分类
const selectCategory = async (category) => {
  selectedCategory.value = category
  // 分类过滤已在 computed 中处理
}

// 滚动到商品区域
const scrollToProducts = () => {
  const element = document.getElementById('products')
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' })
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

  if (fruit.stock === 0) {
    ElMessage.warning('该商品已售罄')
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
  
  // 记录原始 URL（如果还没有记录）
  if (!img.getAttribute('data-original-src')) {
    img.setAttribute('data-original-src', originalSrc)
  }
  
  // 如果是无效的示例 URL（如 example.com），直接显示占位图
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
  fetchFruits()
  if (!userStore.isLoggedIn) {
    userStore.restoreUserState()
  }
})
</script>

<style scoped>
.home-page {
  min-height: 100vh;
  background: var(--bg-secondary);
}

.banner {
  background: var(--primary-gradient);
  color: white;
  text-align: center;
  padding: 100px 20px;
  position: relative;
  overflow: hidden;
  animation: fadeIn 0.8s ease-out;
}

.banner::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320"><path fill="%23ffffff" fill-opacity="0.1" d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,154.7C960,171,1056,181,1152,165.3C1248,149,1344,107,1392,85.3L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path></svg>') no-repeat bottom;
  background-size: cover;
  opacity: 0.3;
}

.banner-content {
  position: relative;
  z-index: 1;
}

.banner h1 {
  font-size: 48px;
  margin-bottom: 15px;
  font-weight: bold;
}

.banner p {
  font-size: 20px;
  margin-bottom: 30px;
  opacity: 0.95;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 30px 20px;
}

.search-section {
  margin-bottom: 30px;
}

.search-input {
  max-width: 600px;
  margin: 0 auto;
}

.category-nav {
  display: flex;
  gap: 15px;
  margin-bottom: 30px;
  flex-wrap: wrap;
  justify-content: center;
}

.category-tag {
  cursor: pointer;
  padding: 12px 28px;
  font-size: 15px;
  font-weight: 500;
  transition: all var(--transition-base);
  border-radius: 24px;
  border: 2px solid transparent;
}

.category-tag:hover {
  transform: translateY(-2px) scale(1.05);
  box-shadow: var(--shadow-lg);
}

.category-tag.is-active {
  background: var(--primary-gradient);
  border-color: var(--primary-color);
  color: white;
}

.fruit-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 25px;
}

.fruit-card {
  background: var(--bg-primary);
  border-radius: var(--border-radius);
  overflow: hidden;
  box-shadow: var(--shadow-md);
  cursor: pointer;
  transition: all var(--transition-base);
  position: relative;
  border: 1px solid var(--border-color);
  animation: fadeIn 0.5s ease-out;
  animation-fill-mode: both;
}

.fruit-card:hover {
  transform: translateY(-8px);
  box-shadow: var(--shadow-xl);
  border-color: var(--primary-color);
}

.fruit-card:nth-child(1) { animation-delay: 0.1s; }
.fruit-card:nth-child(2) { animation-delay: 0.2s; }
.fruit-card:nth-child(3) { animation-delay: 0.3s; }
.fruit-card:nth-child(4) { animation-delay: 0.4s; }
.fruit-card:nth-child(5) { animation-delay: 0.5s; }
.fruit-card:nth-child(6) { animation-delay: 0.6s; }

.fruit-image {
  width: 100%;
  height: 220px;
  overflow: hidden;
  background: #f0f0f0;
  position: relative;
}

.fruit-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s;
}

.fruit-card:hover .fruit-image img {
  transform: scale(1.1);
}

.stock-badge {
  position: absolute;
  top: 10px;
  right: 10px;
  background: #f56c6c;
  color: white;
  padding: 4px 10px;
  border-radius: 12px;
  font-size: 12px;
}

.sold-out {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 18px;
  font-weight: bold;
}

.fruit-info {
  padding: 20px;
}

.fruit-info h3 {
  margin: 0 0 8px 0;
  font-size: 18px;
  color: #333;
  font-weight: 600;
}

.fruit-info .title {
  color: #666;
  font-size: 14px;
  margin: 0 0 8px 0;
  line-height: 1.4;
}

.fruit-info .origin {
  color: #999;
  font-size: 12px;
  margin: 0 0 15px 0;
}

.price-info {
  margin-bottom: 15px;
}

.price {
  color: #f56c6c;
  font-size: 24px;
  font-weight: bold;
}

.weight {
  color: #999;
  font-size: 14px;
  margin-left: 8px;
}

.fruit-info .el-button {
  width: 100%;
}

@media (max-width: 768px) {
  .banner h1 {
    font-size: 32px;
  }

  .banner p {
    font-size: 16px;
  }

  .fruit-list {
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
    gap: 15px;
  }
}
</style>

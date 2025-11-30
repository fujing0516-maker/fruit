<template>
  <div class="admin-fruit-manage">
    <div class="page-header">
      <h1>水果管理</h1>
      <div class="header-actions">
        <el-button type="primary" @click="showAddDialog">
          <el-icon><Plus /></el-icon>
          添加水果
        </el-button>
        <el-button @click="goBack">返回</el-button>
      </div>
    </div>

    <el-card>
      <!-- 搜索和筛选 -->
      <div class="filter-section">
        <el-input
          v-model="searchKeyword"
          placeholder="搜索水果名称..."
          style="width: 300px; margin-right: 15px;"
          clearable
          @input="handleSearch"
        >
          <template #prefix>
            <el-icon><Search /></el-icon>
          </template>
        </el-input>
        <el-select
          v-model="selectedCategory"
          placeholder="选择分类"
          style="width: 200px; margin-right: 15px;"
          clearable
          @change="handleSearch"
        >
          <el-option
            v-for="cat in categories"
            :key="cat"
            :label="cat"
            :value="cat"
          />
        </el-select>
        <el-select
          v-model="statusFilter"
          placeholder="上架状态"
          style="width: 150px;"
          clearable
          @change="handleSearch"
        >
          <el-option label="已上架" value="1" />
          <el-option label="已下架" value="0" />
        </el-select>
      </div>

      <!-- 水果列表表格 -->
      <el-table :data="filteredFruits" v-loading="loading" style="width: 100%; margin-top: 20px;">
        <el-table-column prop="fruit_id" label="ID" width="80" />
        <el-table-column label="图片" width="100">
          <template #default="{ row }">
            <img :src="getImageUrl(row.image_url)" :alt="row.name" class="fruit-thumb" />
          </template>
        </el-table-column>
        <el-table-column prop="name" label="名称" width="150" />
        <el-table-column prop="category" label="分类" width="120" />
        <el-table-column prop="price" label="价格" width="100">
          <template #default="{ row }">
            ¥{{ formatPrice(row.price) }}
          </template>
        </el-table-column>
        <el-table-column prop="stock" label="库存" width="100" />
        <el-table-column prop="is_available" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="row.is_available === 1 ? 'success' : 'info'">
              {{ row.is_available === 1 ? '已上架' : '已下架' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="250" fixed="right">
          <template #default="{ row }">
            <el-button size="small" @click="showEditDialog(row)">编辑</el-button>
            <el-button
              size="small"
              :type="row.is_available === 1 ? 'warning' : 'success'"
              @click="toggleStatus(row)"
            >
              {{ row.is_available === 1 ? '下架' : '上架' }}
            </el-button>
            <el-button size="small" type="danger" @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <!-- 添加/编辑对话框 -->
    <el-dialog
      v-model="dialogVisible"
      :title="dialogTitle"
      width="600px"
      @close="resetForm"
    >
      <el-form :model="form" :rules="rules" ref="formRef" label-width="100px">
        <el-form-item label="水果名称" prop="name">
          <el-input v-model="form.name" placeholder="请输入水果名称" />
        </el-form-item>
        <el-form-item label="标题" prop="title">
          <el-input v-model="form.title" placeholder="请输入标题" />
        </el-form-item>
        <el-form-item label="价格" prop="price">
          <el-input-number v-model="form.price" :min="0" :precision="2" style="width: 100%;" />
        </el-form-item>
        <el-form-item label="重量" prop="weight">
          <el-input-number v-model="form.weight" :min="0" :precision="2" style="width: 100%;" />
        </el-form-item>
        <el-form-item label="产地" prop="origin">
          <el-input v-model="form.origin" placeholder="请输入产地" />
        </el-form-item>
        <el-form-item label="分类" prop="category">
          <el-select v-model="form.category" placeholder="请选择分类" style="width: 100%;">
            <el-option
              v-for="cat in categories"
              :key="cat"
              :label="cat"
              :value="cat"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="库存" prop="stock">
          <el-input-number v-model="form.stock" :min="0" style="width: 100%;" />
        </el-form-item>
        <el-form-item label="图片URL" prop="image_url">
          <el-input v-model="form.image_url" placeholder="请输入图片URL" />
        </el-form-item>
        <el-form-item label="描述" prop="description">
          <el-input
            v-model="form.description"
            type="textarea"
            :rows="4"
            placeholder="请输入描述"
          />
        </el-form-item>
        <el-form-item label="上架状态" prop="is_available">
          <el-radio-group v-model="form.is_available">
            <el-radio :label="1">上架</el-radio>
            <el-radio :label="0">下架</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit" :loading="submitting">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Plus, Search } from '@element-plus/icons-vue'
import { useAdminStore } from '@/stores/admin'
import { adminFruitApi } from '@/api'
import { getImageUrl, formatPrice } from '@/utils'

const router = useRouter()
const adminStore = useAdminStore()

const loading = ref(false)
const submitting = ref(false)
const fruits = ref([])
const searchKeyword = ref('')
const selectedCategory = ref('')
const statusFilter = ref('')
const categories = ref(['时令水果', '进口水果', '热带水果', '有机水果', '瓜类', '柑橘类', '核果', '浆果', '仁果'])

const dialogVisible = ref(false)
const isEdit = ref(false)
const formRef = ref(null)
const form = ref({
  name: '',
  title: '',
  price: 0,
  weight: 0,
  origin: '',
  category: '',
  stock: 0,
  image_url: '',
  description: '',
  is_available: 1
})

const rules = {
  name: [{ required: true, message: '请输入水果名称', trigger: 'blur' }],
  price: [{ required: true, message: '请输入价格', trigger: 'blur' }],
  weight: [{ required: true, message: '请输入重量', trigger: 'blur' }],
  origin: [{ required: true, message: '请输入产地', trigger: 'blur' }],
  category: [{ required: true, message: '请选择分类', trigger: 'change' }],
  stock: [{ required: true, message: '请输入库存', trigger: 'blur' }],
  image_url: [{ required: true, message: '请输入图片URL', trigger: 'blur' }]
}

const dialogTitle = computed(() => isEdit.value ? '编辑水果' : '添加水果')

const filteredFruits = computed(() => {
  let result = fruits.value

  if (searchKeyword.value) {
    const keyword = searchKeyword.value.toLowerCase()
    result = result.filter(fruit => 
      fruit.name.toLowerCase().includes(keyword) ||
      (fruit.title && fruit.title.toLowerCase().includes(keyword))
    )
  }

  if (selectedCategory.value) {
    result = result.filter(fruit => fruit.category === selectedCategory.value)
  }

  if (statusFilter.value !== '') {
    result = result.filter(fruit => fruit.is_available === parseInt(statusFilter.value))
  }

  return result
})

// 获取水果列表（管理员获取所有水果，包括下架的）
const fetchFruits = async () => {
  loading.value = true
  try {
    const response = await adminFruitApi.getAllFruits()
    fruits.value = response.data || []
  } catch (error) {
    ElMessage.error('获取水果列表失败')
  } finally {
    loading.value = false
  }
}

const handleSearch = () => {
  // 搜索逻辑已在 computed 中处理
}

const showAddDialog = () => {
  isEdit.value = false
  resetForm()
  dialogVisible.value = true
}

const currentFruitId = ref(null)

const showEditDialog = (fruit) => {
  isEdit.value = true
  currentFruitId.value = fruit.fruit_id
  form.value = {
    name: fruit.name,
    title: fruit.title || '',
    price: fruit.price,
    weight: fruit.weight,
    origin: fruit.origin,
    category: fruit.category,
    stock: fruit.stock,
    image_url: fruit.image_url,
    description: fruit.description || '',
    is_available: fruit.is_available
  }
  dialogVisible.value = true
}

const resetForm = () => {
  currentFruitId.value = null
  form.value = {
    name: '',
    title: '',
    price: 0,
    weight: 0,
    origin: '',
    category: '',
    stock: 0,
    image_url: '',
    description: '',
    is_available: 1
  }
  if (formRef.value) {
    formRef.value.clearValidate()
  }
}

const handleSubmit = async () => {
  if (!formRef.value) return

  await formRef.value.validate(async (valid) => {
    if (valid) {
      submitting.value = true
      try {
        if (isEdit.value && currentFruitId.value) {
          await adminFruitApi.updateFruit(currentFruitId.value, form.value)
          ElMessage.success('更新成功')
        } else {
          await adminFruitApi.addFruit(form.value)
          ElMessage.success('添加成功')
        }
        dialogVisible.value = false
        currentFruitId.value = null
        fetchFruits()
      } catch (error) {
        ElMessage.error(error.message || '操作失败')
      } finally {
        submitting.value = false
      }
    }
  })
}

const toggleStatus = async (fruit) => {
  try {
    const newStatus = fruit.is_available === 1 ? 0 : 1
    await adminFruitApi.updateFruitStatus(fruit.fruit_id, newStatus)
    ElMessage.success('状态更新成功')
    fetchFruits()
  } catch (error) {
    ElMessage.error(error.message || '操作失败')
  }
}

const handleDelete = async (fruit) => {
  try {
    await ElMessageBox.confirm('确定要删除这个水果吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    await adminFruitApi.deleteFruit(fruit.fruit_id)
    ElMessage.success('删除成功')
    fetchFruits()
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error(error.message || '删除失败')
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
  fetchFruits()
})
</script>

<style scoped>
.admin-fruit-manage {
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

.header-actions {
  display: flex;
  gap: 10px;
}

.filter-section {
  display: flex;
  align-items: center;
  margin-bottom: 20px;
}

.fruit-thumb {
  width: 60px;
  height: 60px;
  object-fit: cover;
  border-radius: 4px;
}
</style>


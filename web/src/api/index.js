import axios from 'axios'

// 创建 axios 实例
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
})

// 请求拦截器
api.interceptors.request.use(
  config => {
    // 从 localStorage 获取 token（如果有）
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  error => {
    return Promise.reject(error)
  }
)

// 响应拦截器
api.interceptors.response.use(
  response => {
    // 检查响应数据结构
    const data = response.data
    
    // 如果响应数据有 code 字段（统一响应格式）
    if (data && typeof data === 'object' && 'code' in data) {
      if (data.code === 200) {
        // 成功，返回整个响应对象（包含 code, msg, data）
        return data
      } else {
        // 业务错误
        return Promise.reject(new Error(data.msg || '请求失败'))
      }
    }
    
    // 如果没有 code 字段，直接返回数据（兼容其他格式）
    return data
  },
  error => {
    // HTTP 错误
    const message = error.response?.data?.msg || error.message || '网络错误'
    return Promise.reject(new Error(message))
  }
)

// 用户相关 API
export const userApi = {
  // 用户注册
  register(data) {
    return api.post('/user/register', data)
  },
  // 用户登录
  login(data) {
    return api.post('/user/login', data)
  },
  // 获取用户信息
  getUserInfo(id) {
    return api.get(`/user/${id}`)
  },
  // 更新用户信息
  updateUser(id, data) {
    return api.put(`/user/${id}`, data)
  }
}

// 水果相关 API
export const fruitApi = {
  // 获取所有水果列表
  getFruitList() {
    return api.get('/fruit/list')
  },
  // 按分类获取水果
  getFruitsByCategory(category) {
    return api.get(`/fruit/category/${category}`)
  },
  // 获取水果详情
  getFruitById(id) {
    return api.get(`/fruit/${id}`)
  },
  // 管理员-添加水果
  addFruit(data) {
    return api.post('/fruit/admin/add', data)
  },
  // 管理员-更新水果
  updateFruit(id, data) {
    return api.put(`/fruit/admin/${id}`, data)
  },
  // 管理员-删除水果
  deleteFruit(id) {
    return api.delete(`/fruit/admin/${id}`)
  },
  // 管理员-上下架水果
  updateFruitStatus(id, isAvailable) {
    return api.put(`/fruit/admin/${id}/status`, null, {
      params: { isAvailable }
    })
  }
}

// 购物车相关 API
export const cartApi = {
  // 获取购物车列表
  getCartList(userId) {
    return api.get('/cart/list', { params: { userId } })
  },
  // 添加到购物车
  addToCart(data) {
    return api.post('/cart/add', data)
  },
  // 更新购物车
  updateCart(data) {
    return api.put('/cart/update', data)
  },
  // 删除购物车商品
  deleteCart(cartId) {
    return api.delete('/cart/delete', { params: { cartId } })
  },
  // 清空购物车
  clearCart(userId) {
    return api.delete('/cart/clear', { params: { userId } })
  }
}

// 订单相关 API
export const orderApi = {
  // 创建订单
  createOrder(data) {
    return api.post('/order/create', data)
  },
  // 获取用户订单列表
  getUserOrders(userId) {
    return api.get('/order/list', { params: { userId } })
  },
  // 管理员-获取所有订单
  getAllOrders() {
    return api.get('/order/admin/all')
  },
  // 管理员-更新订单状态
  updateOrderStatus(id, status) {
    return api.put(`/order/admin/${id}/status`, null, {
      params: { status }
    })
  }
}

// 管理员相关 API
export const adminApi = {
  // 管理员登录
  login(data) {
    return api.post('/admin/login', data)
  },
  // 获取管理员信息
  getAdminInfo(id) {
    return api.get(`/admin/${id}`)
  }
}

// 管理员水果管理 API
export const adminFruitApi = {
  // 获取所有水果（包括下架的）
  getAllFruits() {
    return api.get('/fruit/admin/list')
  },
  // 添加水果
  addFruit(data) {
    return api.post('/fruit/admin/add', data)
  },
  // 更新水果
  updateFruit(id, data) {
    return api.put(`/fruit/admin/${id}`, data)
  },
  // 删除水果
  deleteFruit(id) {
    return api.delete(`/fruit/admin/${id}`)
  },
  // 更新水果上下架状态
  updateFruitStatus(id, isAvailable) {
    return api.put(`/fruit/admin/${id}/status`, null, {
      params: { isAvailable }
    })
  }
}

// 管理员订单管理 API
export const adminOrderApi = {
  // 获取所有订单
  getAllOrders() {
    return api.get('/order/admin/all')
  },
  // 更新订单状态
  updateOrderStatus(id, status) {
    return api.put(`/order/admin/${id}/status`, null, {
      params: { status }
    })
  }
}

export default api


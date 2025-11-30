/**
 * 工具函数
 */

// 格式化价格
export const formatPrice = (price) => {
  if (!price && price !== 0) return '0.00'
  return Number(price).toFixed(2)
}

// 格式化日期
export const formatDate = (dateString, format = 'YYYY-MM-DD HH:mm:ss') => {
  if (!dateString) return ''
  const date = new Date(dateString)
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  const hours = String(date.getHours()).padStart(2, '0')
  const minutes = String(date.getMinutes()).padStart(2, '0')
  const seconds = String(date.getSeconds()).padStart(2, '0')
  
  return format
    .replace('YYYY', year)
    .replace('MM', month)
    .replace('DD', day)
    .replace('HH', hours)
    .replace('mm', minutes)
    .replace('ss', seconds)
}

// 防抖函数
export const debounce = (func, wait = 300) => {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

// 节流函数
export const throttle = (func, limit = 300) => {
  let inThrottle
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args)
      inThrottle = true
      setTimeout(() => inThrottle = false, limit)
    }
  }
}

// 验证手机号
export const validatePhone = (phone) => {
  const phoneReg = /^1[3-9]\d{9}$/
  return phoneReg.test(phone)
}

// 验证邮箱
export const validateEmail = (email) => {
  const emailReg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailReg.test(email)
}

// 获取订单状态颜色
export const getOrderStatusColor = (status) => {
  const statusMap = {
    '待支付': 'warning',
    '已支付': 'success',
    '已完成': 'info',
    '已取消': 'danger',
    '配送中': 'primary'
  }
  return statusMap[status] || 'info'
}

// 生成占位图（使用 SVG，不依赖外部服务）
const getPlaceholderImage = (text = '暂无图片', width = 300, height = 300) => {
  const svg = `<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
    <rect width="100%" height="100%" fill="#f0f0f0"/>
    <text x="50%" y="50%" font-family="Arial, sans-serif" font-size="16" fill="#999" 
          text-anchor="middle" dominant-baseline="middle">${text}</text>
  </svg>`
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}

// 获取图片 URL（支持代理模式）
export const getImageUrl = (url, useProxy = false) => {
  // 如果 URL 为空或无效，返回占位图
  if (!url || url === null || url === undefined || url === '') {
    return getPlaceholderImage('暂无图片')
  }
  
  // 转换为字符串并去除首尾空格
  const urlString = String(url).trim()
  
  // 如果转换后为空字符串或无效值，返回占位图
  if (urlString === '' || urlString === 'null' || urlString === 'undefined') {
    return getPlaceholderImage('暂无图片')
  }
  
  // 如果使用代理模式，通过后端代理访问（解决 CORS 问题）
  if (useProxy) {
    // 使用与 API 相同的 baseURL
    const baseURL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api'
    const proxyUrl = `${baseURL}/image/proxy?url=${encodeURIComponent(urlString)}`
    return proxyUrl
  }
  
  // 直接返回原始 URL
  return urlString
}

// 本地存储工具
export const storage = {
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch (e) {
      // 存储失败时静默处理，避免影响用户体验
      if (import.meta.env.DEV) {
        console.error('存储失败:', e)
      }
    }
  },
  get(key) {
    try {
      const value = localStorage.getItem(key)
      return value ? JSON.parse(value) : null
    } catch (e) {
      if (import.meta.env.DEV) {
        console.error('读取失败:', e)
      }
      return null
    }
  },
  remove(key) {
    try {
      localStorage.removeItem(key)
    } catch (e) {
      if (import.meta.env.DEV) {
        console.error('删除失败:', e)
      }
    }
  },
  clear() {
    try {
      localStorage.clear()
    } catch (e) {
      if (import.meta.env.DEV) {
        console.error('清空失败:', e)
      }
    }
  }
}

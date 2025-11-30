/**
 * 图片代理工具
 * 如果图片服务器有 CORS 限制，可以通过后端代理访问
 */

// 图片代理服务地址（如果需要）
const PROXY_BASE_URL = 'http://localhost:8080/api/image/proxy?url='

/**
 * 获取图片 URL（支持代理）
 * @param {string} url - 原始图片 URL
 * @param {boolean} useProxy - 是否使用代理（默认 false）
 * @returns {string} 处理后的图片 URL
 */
export const getImageUrlWithProxy = (url, useProxy = false) => {
  if (!url || (typeof url === 'string' && url.trim() === '')) {
    return 'https://via.placeholder.com/300x300?text=暂无图片'
  }
  
  const urlString = String(url).trim()
  
  if (urlString === '' || urlString === 'null' || urlString === 'undefined') {
    return 'https://via.placeholder.com/300x300?text=暂无图片'
  }
  
  // 如果使用代理，通过后端代理访问
  if (useProxy) {
    return `${PROXY_BASE_URL}${encodeURIComponent(urlString)}`
  }
  
  // 直接返回原始 URL
  return urlString
}

/**
 * 检查图片是否可以加载
 * @param {string} url - 图片 URL
 * @returns {Promise<boolean>} 是否可以加载
 */
export const checkImageLoadable = (url) => {
  return new Promise((resolve) => {
    if (!url) {
      resolve(false)
      return
    }
    
    const img = new Image()
    img.onload = () => resolve(true)
    img.onerror = () => resolve(false)
    img.src = url
  })
}


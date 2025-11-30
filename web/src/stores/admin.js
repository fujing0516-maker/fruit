import { defineStore } from 'pinia'
import { adminApi } from '@/api'

export const useAdminStore = defineStore('admin', {
  state: () => ({
    adminInfo: null,
    isLoggedIn: false
  }),

  getters: {
    adminId: (state) => state.adminInfo?.admin_id || null,
    adminName: (state) => state.adminInfo?.name || '',
    username: (state) => state.adminInfo?.username || ''
  },

  actions: {
    // 管理员登录
    async login(username, password) {
      try {
        const response = await adminApi.login({ username, password })
        this.adminInfo = response.data
        this.isLoggedIn = true
        // 保存管理员信息到 localStorage
        localStorage.setItem('adminInfo', JSON.stringify(response.data))
        localStorage.setItem('adminIsLoggedIn', 'true')
        return { success: true, message: response.msg }
      } catch (error) {
        return { success: false, message: error.message }
      }
    },

    // 获取管理员信息
    async fetchAdminInfo(adminId) {
      try {
        const response = await adminApi.getAdminInfo(adminId)
        this.adminInfo = response.data
        return { success: true, data: response.data }
      } catch (error) {
        return { success: false, message: error.message }
      }
    },

    // 退出登录
    logout() {
      this.adminInfo = null
      this.isLoggedIn = false
      localStorage.removeItem('adminInfo')
      localStorage.removeItem('adminIsLoggedIn')
    },

    // 从 localStorage 恢复管理员状态
    restoreAdminState() {
      const savedAdminInfo = localStorage.getItem('adminInfo')
      const savedIsLoggedIn = localStorage.getItem('adminIsLoggedIn')
      if (savedAdminInfo && savedIsLoggedIn === 'true') {
        this.adminInfo = JSON.parse(savedAdminInfo)
        this.isLoggedIn = true
      }
    }
  }
})


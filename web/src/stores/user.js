import { defineStore } from 'pinia'
import { userApi } from '@/api'

export const useUserStore = defineStore('user', {
  state: () => ({
    userInfo: null,
    isLoggedIn: false
  }),

  getters: {
    userId: (state) => state.userInfo?.user_id || null,
    username: (state) => state.userInfo?.username || '',
    nickname: (state) => state.userInfo?.nickname || ''
  },

  actions: {
    // 用户登录
    async login(username, password) {
      try {
        const response = await userApi.login({ username, password })
        this.userInfo = response.data
        this.isLoggedIn = true
        // 保存用户信息到 localStorage
        localStorage.setItem('userInfo', JSON.stringify(response.data))
        localStorage.setItem('isLoggedIn', 'true')
        return { success: true, message: response.msg }
      } catch (error) {
        return { success: false, message: error.message }
      }
    },

    // 用户注册
    async register(userData) {
      try {
        const response = await userApi.register(userData)
        return { success: true, message: response.msg, data: response.data }
      } catch (error) {
        return { success: false, message: error.message }
      }
    },

    // 获取用户信息
    async fetchUserInfo(userId) {
      try {
        const response = await userApi.getUserInfo(userId)
        this.userInfo = response.data
        return { success: true, data: response.data }
      } catch (error) {
        return { success: false, message: error.message }
      }
    },

    // 更新用户信息
    async updateUserInfo(userId, userData) {
      try {
        const response = await userApi.updateUser(userId, userData)
        this.userInfo = { ...this.userInfo, ...response.data }
        localStorage.setItem('userInfo', JSON.stringify(this.userInfo))
        return { success: true, message: response.msg }
      } catch (error) {
        return { success: false, message: error.message }
      }
    },

    // 退出登录
    logout() {
      this.userInfo = null
      this.isLoggedIn = false
      localStorage.removeItem('userInfo')
      localStorage.removeItem('isLoggedIn')
      localStorage.removeItem('token')
    },

    // 从 localStorage 恢复用户状态
    restoreUserState() {
      const savedUserInfo = localStorage.getItem('userInfo')
      const savedIsLoggedIn = localStorage.getItem('isLoggedIn')
      if (savedUserInfo && savedIsLoggedIn === 'true') {
        this.userInfo = JSON.parse(savedUserInfo)
        this.isLoggedIn = true
      }
    }
  }
})


import { defineStore } from 'pinia'
import { cartApi } from '@/api'

export const useCartStore = defineStore('cart', {
  state: () => ({
    cartItems: [],
    loading: false
  }),

  getters: {
    // 购物车商品总数
    totalCount: (state) => {
      return state.cartItems.reduce((sum, item) => sum + item.quantity, 0)
    },
    // 购物车总价
    totalPrice: (state) => {
      return state.cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
    },
    // 购物车是否为空
    isEmpty: (state) => state.cartItems.length === 0
  },

  actions: {
    // 获取购物车列表
    async fetchCartList(userId) {
      this.loading = true
      try {
        const response = await cartApi.getCartList(userId)
        this.cartItems = response.data || []
        return { success: true, data: response.data }
      } catch (error) {
        return { success: false, message: error.message }
      } finally {
        this.loading = false
      }
    },

    // 添加到购物车
    async addToCart(userId, fruitId, quantity) {
      try {
        const response = await cartApi.addToCart({
          userId,
          fruitId,
          quantity
        })
        // 重新获取购物车列表
        await this.fetchCartList(userId)
        return { success: true, message: response.msg }
      } catch (error) {
        return { success: false, message: error.message }
      }
    },

    // 更新购物车商品数量
    async updateCart(cartId, quantity) {
      try {
        const response = await cartApi.updateCart({ cartId, quantity })
        // 更新本地状态
        const item = this.cartItems.find(item => item.cartId === cartId)
        if (item) {
          item.quantity = quantity
        }
        return { success: true, message: response.msg }
      } catch (error) {
        return { success: false, message: error.message }
      }
    },

    // 删除购物车商品
    async deleteCart(cartId) {
      try {
        const response = await cartApi.deleteCart(cartId)
        // 从本地状态中移除
        this.cartItems = this.cartItems.filter(item => item.cartId !== cartId)
        return { success: true, message: response.msg }
      } catch (error) {
        return { success: false, message: error.message }
      }
    },

    // 清空购物车
    async clearCart(userId) {
      try {
        const response = await cartApi.clearCart(userId)
        this.cartItems = []
        return { success: true, message: response.msg }
      } catch (error) {
        return { success: false, message: error.message }
      }
    }
  }
})


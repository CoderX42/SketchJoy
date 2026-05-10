import { defineStore } from 'pinia'
import { userApi } from '@/api/modules/user'
import type { UserVO } from '@/types/user'

interface UserState {
  token: string | null
  userInfo: UserVO | null
}

export const useUserStore = defineStore('user', {
  state: (): UserState => ({
    token: localStorage.getItem('admin_token') || null,
    userInfo: null,
  }),

  actions: {
    setToken(token: string) {
      this.token = token
      localStorage.setItem('admin_token', token)
    },

    async fetchUserInfo() {
      try {
        const data = await userApi.profile()
        this.userInfo = data
      } catch (error) {
        console.error('获取用户信息失败', error)
      }
    },

    logout() {
      this.token = null
      this.userInfo = null
      localStorage.removeItem('admin_token')
    },
  },
})
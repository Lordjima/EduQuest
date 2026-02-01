import { defineStore } from 'pinia'
import { ref } from 'vue'
import { api } from '@/services/api'
import type { User } from '@/types/user'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null)
  const loaded = ref(false) // indique si la session a été chargée

  /* =====================================================
     🔄 CHARGER LA SESSION UTILISATEUR
     ===================================================== */
  async function me() {
    try {
      const res = await api.me()
      user.value = res.user || null
    } catch {
      user.value = null
    } finally {
      loaded.value = true
    }
  }

  /* =====================================================
     🔐 LOGIN
     ===================================================== */
  async function login(email: string, password: string) {
    const res = await api.login({ email, password })
    if (res.user) {
      user.value = res.user
    }
    return res
  }

  /* =====================================================
     🆕 REGISTER
     ===================================================== */
  async function register(payload: any) {
    return api.register(payload)
  }

  /* =====================================================
     🚪 LOGOUT
     ===================================================== */
  async function logout() {
    await api.logout()
    user.value = null
  }

  /* =====================================================
     🔎 IS ADMIN ?
     ===================================================== */
  const isAdmin = () => user.value?.role === 'admin'

  return {
    user,
    loaded,
    me,
    login,
    register,
    logout,
    isAdmin,
  }
})

import { defineStore } from 'pinia'
import { computed } from 'vue'
import { useAuth } from '@/composables/auth.ts'

export const useAuthStore = defineStore('auth', () => {
  const { data: user } = useAuth()

  const isAuthenticated = computed(() => !!user.value)
  const isAdmin = computed(() => user.value?.role === 'admin')

  return {
    user,
    isAuthenticated,
    isAdmin,
  }
})

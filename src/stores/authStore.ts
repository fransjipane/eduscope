import type { User } from '@/types'
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>()

  const isAuthenticated = computed(() => user.value ? true : false)
  const isAdmin = computed(() => user.value?.role === 'admin')
  const isWriter = computed(() => user.value?.role === 'writer')

  return {
    user,
    isAuthenticated,
    isAdmin,
    isWriter,
  }
})

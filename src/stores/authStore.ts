import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { useAuth } from '@/composables/auth.ts'

export const useAuthStore = defineStore('auth', () => {
  const { data: user, refresh } = useAuth()

  const hasFetchedSession = ref(false)
  const isAuthenticated = computed(() => !!user.value)
  const isAdmin = computed(() => user.value?.role === 'admin')

  return {
    user,
    isAuthenticated,
    hasFetchedSession,
    isAdmin,
    refresh,
  }
})

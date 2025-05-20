import type { User } from '@/types'
import { useQueryCache } from '@pinia/colada'
import { defineStore } from 'pinia'
import {  computed } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  const queryCache = useQueryCache()
  const user = computed(() => queryCache.getQueryData<User>(['user']))

  const isAuthenticated = computed(() => !!user.value)
  const isAdmin = computed(() => user.value?.role === 'admin')

  return {
    user,
    isAuthenticated,
    isAdmin
  }
})

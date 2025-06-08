// authGuard.ts
import { useAuthStore } from '@/stores/authStore'
import { storeToRefs } from 'pinia'
import type { RouteLocation } from 'vue-router'

export async function authGuard(to: RouteLocation) {
  const { isAuthenticated, isAdmin } = storeToRefs(useAuthStore())

  if (to.meta.requiresAuth && !isAuthenticated.value) {
    return { name: 'login' }
  }

  if (to.name === 'login' && isAuthenticated.value) {
    return { name: 'home' }
  }

  if (to.meta.role === 'admin' && !isAdmin.value) {
    return { name: 'unauthorized' }
  }

  return true
}

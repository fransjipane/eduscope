// authGuard.ts
import { useAuthStore } from '@/stores/authStore'
import type { RouteLocation } from 'vue-router'

export async function authGuard(to: RouteLocation) {
  const {isAuthenticated, isAdmin} = useAuthStore()

  if (to.meta.requiresAuth && !isAuthenticated) {
    return { name: 'login' }
  }

  if (to.name === 'login' && isAuthenticated) {
    return { name: 'home' }
  }

  if (to.meta.role === 'admin' && !isAdmin) {
    return { name: 'unauthorized' }
  }

  return true
}

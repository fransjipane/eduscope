// authGuard.ts
import { useAuthStore } from '@/stores/authStore'
import type { RouteLocation } from 'vue-router'

export function authGuard(to: RouteLocation) {
  const auth = useAuthStore()

  // Zorg dat je infinite redirect voorkomt (zoals naar login zelf)
  if (!auth.isAuthenticated && to.name !== 'login') {
    return { name: 'login' }
  }

  // Role checks
  if (to.meta.role === 'admin' && !auth.isAdmin) {
    return { name: 'unauthorized' }
  }

  return true
}

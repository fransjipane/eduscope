// authGuard.ts
import type { User } from '@/types'
import { useQueryCache } from '@pinia/colada'
import type { RouteLocation } from 'vue-router'

export async function authGuard(to: RouteLocation) {
  const queryCache = useQueryCache()
  const user = queryCache.getQueryData(['user']) as User
  const isAuthenticated = !!user

  if (to.meta.requiresAuth && !isAuthenticated) {
    return { name: 'login' }
  }

  if (to.name === 'login' && isAuthenticated) {
    return { name: 'home' }
  }

  if (to.meta.role === 'admin' && user?.role !== to.meta.role) {
    return { name: 'unauthorized' }
  }

  return true
}

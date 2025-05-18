import { authGuard } from '@/guards/authGuard'
import { createRouter, createWebHistory } from 'vue-router'

const adminMeta = {requiresAuth: true, role: 'admin'}
const writerMeta = {requiresAuth: true, role: 'writer'}

const routes = [
    {
      path: '/',
      name: 'home',
      component: () => import('../views/HomeView.vue'),
      meta: writerMeta
    },
    {
      path: '/admin',
      name: 'admin',
      component: () => import('../views/HomeView.vue'),
      meta: adminMeta
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('../views/LoginView.vue'),
    },
    // Misc
    {
      path: '/unauthorized',
      name: 'unauthorized',
      component: () => import('../views/UnauthView.vue'),
    },
  ]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

router.beforeEach((to) => {
  return authGuard(to)
})


export default router

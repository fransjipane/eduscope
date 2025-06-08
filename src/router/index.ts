import { useAuth } from '@/composables/auth'
import { authGuard } from '@/guards/authGuard'
import { createRouter, createWebHistory } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useAuthStore } from '@/stores/authStore.ts'

const adminMeta = { requiresAuth: true, role: 'admin' }
const writerMeta = { requiresAuth: true, role: 'writer' }

const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('../views/HomeView.vue'),
    meta: { ...writerMeta, title: 'Concepten' },
  },
  {
    path: '/:id',
    name: 'edit',
    component: () => import('../views/EditView.vue'),
    meta: { ...writerMeta, title: 'Bewerken' },
    props: true,
  },
  {
    path: '/:id/preview',
    name: 'preview',
    component: () => import('../views/PreviewView.vue'),
    meta: { ...writerMeta, title: 'Voorbeeld' },
    props: true,
  },
  {
    path: '/nieuw',
    name: 'add',
    component: () => import('../views/AddView.vue'),
    meta: { ...writerMeta, title: 'Toevoegen' },
  },
  {
    path: '/rubrieken',
    name: 'categories',
    component: () => import('../views/CategoriesView.vue'),
    meta: { ...adminMeta, title: 'Rubrieken' },
  },
  {
    path: '/redacteurs',
    name: 'writers',
    component: () => import('../views/WritersView.vue'),
    meta: { ...adminMeta, title: 'Redacteurs' },
  },
  {
    path: '/nieuwsbrieven',
    name: 'newsletters',
    component: () => import('../views/NewslettersView.vue'),
    meta: { ...adminMeta, title: 'Nieuwsbrieven' },
  },
  {
    path: '/login',
    name: 'login',
    component: () => import('../views/LoginView.vue'),
    meta: { title: 'Login' },
  },
  {
    path: '/unauthorized',
    name: 'unauthorized',
    component: () => import('../views/UnauthView.vue'),
    meta: { title: 'Ongemachtigd' },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'notFound',
    component: () => import('../views/NotFound.vue'),
    meta: { title: 'Pagina niet gevonden' },
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

router.beforeEach(async (to) => {
  const { refresh, loginServerError } = useAuth()
  const { hasFetchedSession } = storeToRefs(useAuthStore())

  if (!hasFetchedSession.value && to.name !== 'login') {
    hasFetchedSession.value = true
    try {
      await refresh()
    } catch {
      loginServerError.value = { status: 500, message: 'Er is iets foutgelopen' }
    }
  }

  return authGuard(to)
})

let initial = true

router.afterEach(() => {
  if (initial) {
    initial = false
    return
  }

  setTimeout(() => {
    const h1 = document.querySelector('main h1') as HTMLHeadingElement
    if (!h1) {
      return
    }

    h1.tabIndex = -1
    h1.focus()
  })
})

export default router

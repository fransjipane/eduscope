// src/api/auth.ts
import { myAxios } from '@/instances/myAxios'
import type { User } from '@/types'

const getCsrfCookie = async () => {
  await myAxios.get('/sanctum/csrf-cookie', { baseURL: import.meta.env.VITE_API_BASE_URL })
}

const login = async (payload: { email: string; password: string }) => {
  await getCsrfCookie()
  return myAxios.post('/login', payload)
}

const logout = async () => {
  return myAxios.post('/logout')
}

const fetchUser = async () => {
  return myAxios.get<User>('/user')
}

export { login, logout, fetchUser }

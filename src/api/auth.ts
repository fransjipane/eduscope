// src/api/auth.ts
import { myAxios } from "@/instances/myAxios";
import type { User } from "@/types";

async function getCsrfCookie() {
  await myAxios.get('/sanctum/csrf-cookie', {baseURL: import.meta.env.VITE_API_BASE_URL})
}

async function login(payload: { email: string; password: string }) {
  await getCsrfCookie()
  return myAxios.post('/login', payload)
}

async function logout() {
  return myAxios.post('/logout')
}

async function fetchUser() {
  return myAxios.get<User>('/user')
}

export {login, logout, fetchUser}

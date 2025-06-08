import { useUser } from '@/queries/user.ts'
import { useLogin } from '@/mutations/login.ts'
import { useLogout } from '@/mutations/logout.ts'
import { ref } from 'vue'

export const useAuth = function () {
  const hasFetchedSession = ref(false)
  const { query } = useUser()
  const {
    mutate: login,
    serverError: loginServerError,
    error: loginError,
    status: loginStatus,
    isLoading: loginLoading,
  } = useLogin()
  const { mutate: logout, error: logoutError, status: logoutStatus } = useLogout()

  return {
    ...query,
    hasFetchedSession,
    login,
    loginError,
    loginServerError,
    loginStatus,
    loginLoading,
    logout,
    logoutError,
    logoutStatus,
  }
}

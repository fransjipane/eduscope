import { useUser } from '@/queries/user.ts'
import { useLogin } from '@/mutations/login.ts'
import { useLogout } from '@/mutations/logout.ts'

export const useAuth = function() {

  const {query, hasFetchedSession} = useUser()
  const { mutate: login, error: loginError, status: loginStatus } = useLogin()
  const { mutate: logout, error: logoutError, status: logoutStatus } = useLogout()

  return { ...query, hasFetchedSession, login, loginError, loginStatus, logout, logoutError, logoutStatus }

}

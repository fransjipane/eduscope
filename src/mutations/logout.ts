import { logout } from '@/api/auth'
import { useMutation } from '@pinia/colada'
import { useQueryCache } from '@pinia/colada'

export const useLogout = () => {
  const queryCache = useQueryCache()

  return useMutation({
    mutation: async () => await logout(),
    onSuccess() {
      queryCache.invalidateQueries({ key: ['user'], active: null })
      queryCache.invalidateQueries({ key: ['drafts'], active: null })
      queryCache.setQueryData(['user'], null)
    },
  })
}

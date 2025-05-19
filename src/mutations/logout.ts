import { logout } from "@/api/auth"
import { useMutation } from "@pinia/colada"
import { useQueryCache } from '@pinia/colada'

export const useLogout = () => {
  const queryCache = useQueryCache()

  return useMutation({
  mutation: () => logout(),
  async onSettled() {
    await queryCache.setQueryData(['user'], null)
    await queryCache.invalidateQueries({ key: ['user']})
  }
})}




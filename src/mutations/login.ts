import { login } from "@/api/auth"
import { useMutation, useQueryCache } from "@pinia/colada"

export const useLogin = () => {
  const queryCache = useQueryCache()

  return useMutation({
    mutation: (payload: { email: string; password: string }) => login(payload),
    async onSettled() {
    await queryCache.invalidateQueries({ key: ['user'], exact: true })
  }
  })
}

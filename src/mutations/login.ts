import { login } from '@/api/auth'
import type { ServerError } from '@/types'
import { defineMutation, useMutation, useQueryCache } from '@pinia/colada'
import type { AxiosError } from 'axios'
import { ref } from 'vue'

export const useLogin = defineMutation(() => {
  const queryCache = useQueryCache()
  const serverError = ref<ServerError | null>()

  const mutation = useMutation({
    mutation: async (payload: { email: string; password: string }) => await login(payload),

    async onError(AxiosError: AxiosError) {
      serverError.value = {
        status: AxiosError.status as number,
        message: AxiosError.message,
      }
    },

    onSuccess() {
      queryCache.invalidateQueries({ key: ['user'] })
      serverError.value = null
    },
  })

  return { ...mutation, serverError }
})

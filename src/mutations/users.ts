import { inviteWriter, promoteWriter } from '@/api/users'
import type { ErrorResponse, ServerError } from '@/types'
import { useQueryCache, useMutation } from '@pinia/colada'
import { Axios, type AxiosError, type AxiosResponse } from 'axios'
import { ref } from 'vue'

export const usePromoteWriter = () => {
  const serverError = ref<ServerError>({ status: 0, message: '' })
  const queryCache = useQueryCache()

  const mutation = useMutation({
    mutation: async (id: number) => {
      await promoteWriter(id)
      return id as number
    },

    onError(error: AxiosError) {
      serverError.value.status = error.status as number
      serverError.value.message = error.message
    },

    onSuccess() {
      queryCache.invalidateQueries({ key: ['writers'], active: null })
      queryCache.invalidateQueries({ key: ['admins'], active: null })
    },
  })

  return { ...mutation, serverError }
}

export const useInviteWriter = () => {
  const serverError = ref('')
  const successMessage = ref('')

  const mutation = useMutation({
    mutation: async (email: string) => {
      await inviteWriter(email)
      return email
    },

    onError(error: ErrorResponse, email: string) {
      serverError.value = error.response.data.message
      console.log(error.response.data.message)

      if (error.response.data.message === 'The email has already been taken.')
        serverError.value = `Er is al een uitnodiging verzonden naar ${email}`
      if (error.response.data.message === 'The email field must be a valid email address.')
        serverError.value = `${email} is geen geldige e-mail.`
    },

    onSuccess(email: string) {
      successMessage.value = `Er is een uitnodiging verzonden naar ${email}`
    },
  })

  return { ...mutation, serverError, successMessage }
}

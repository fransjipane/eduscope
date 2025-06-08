import { inviteWriter, promoteWriter } from '@/api/users'
import type { MessageResponse } from '@/types'
import { useQueryCache, useMutation, defineMutation } from '@pinia/colada'
import { ref } from 'vue'

export const usePromoteWriter = defineMutation(() => {
  const serverError = ref('')
  const successMessage = ref('')
  const queryCache = useQueryCache()

  const mutation = useMutation({
    mutation: async (id: number) => {
      return await promoteWriter(id)
    },

    onError(error: MessageResponse) {
      serverError.value = error.response.data.message
      successMessage.value = ''
    },

    onSuccess(data) {
      successMessage.value = data.data.message
      serverError.value = ''
      queryCache.invalidateQueries({ key: ['writers'], active: null })
      queryCache.invalidateQueries({ key: ['admins'], active: null })
    },
  })

  return { ...mutation, serverError }
})

export const useInviteWriter = defineMutation(() => {
  const serverError = ref('')
  const successMessage = ref('')

  const mutation = useMutation({
    mutation: async (email: string) => {
      return await inviteWriter(email)
    },

    onError(error: MessageResponse) {
      serverError.value = error.response.data.message
      successMessage.value = ''
    },

    onSuccess(data) {
      successMessage.value = data.data.message
      serverError.value = ''
    },
  })

  return { ...mutation, serverError, successMessage }
})

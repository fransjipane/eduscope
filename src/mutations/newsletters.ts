import { defineMutation, useMutation, useQueryCache } from '@pinia/colada'
import { ref } from 'vue'
import type { MessageResponse, NewsletterInput } from '@/types'
import { updateNewsletter } from '@/api/newsletters.ts'

export const useUpdateNewsletter = defineMutation(() => {
  const serverError = ref('')
  const successMessage = ref('')
  const queryCache = useQueryCache()

  const mutation = useMutation({
    mutation: async (payload: NewsletterInput) => {
      return await updateNewsletter(payload)
    },

    onError(error: MessageResponse) {
      serverError.value = error.response.data.message
      successMessage.value = ''
    },

    onSuccess(data) {
      successMessage.value = data.data.message
      serverError.value = ''
      queryCache.invalidateQueries({ key: ['newsletters'], active: null })
    },
  })

  return { ...mutation, serverError, successMessage }
})

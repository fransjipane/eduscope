import { defineMutation, useMutation, useQueryCache } from '@pinia/colada'
import { ref } from 'vue'
import type { NewsletterInput } from '@/types'
import { AxiosError } from 'axios'
import { updateNewsletter } from '@/api/newsletters.ts'

export const useUpdateNewsletter = defineMutation(() => {
  const serverError = ref({ id: 0, message: '' })
  const successMessage = ref({ id: 0, message: '' })
  const queryCache = useQueryCache()

  const mutation = useMutation({
    mutation: async (payload: NewsletterInput) => {
      await updateNewsletter(payload)
      return payload
    },

    onError(error: AxiosError, payload: NewsletterInput) {
      serverError.value = {
        id: payload.id as number,
        message: error.message,
      }
      successMessage.value = { id: 0, message: '' }
    },

    onSuccess(payload: NewsletterInput) {
      successMessage.value = {
        id: payload.id as number,
        message: 'Nieuwsbrief succesvol bijgewerkt',
      }
      serverError.value = { id: 0, message: '' }
      queryCache.invalidateQueries({ key: ['newsletters'], active: null })
    },
  })

  return { ...mutation, serverError, successMessage }
})

import { addDraft, editDraft, updateStatus } from '@/api/newsitems'
import type { AxiosError } from 'axios'
import type { NewsitemInput, ServerError, UpdateStatus } from '@/types'
import { defineMutation, useMutation, useQueryCache } from '@pinia/colada'
import { ref } from 'vue'
import { useRouter } from 'vue-router'

export const useDraft = defineMutation(() => {
  const serverError = ref<ServerError | null>()
  const router = useRouter()
  const queryCache = useQueryCache()

  const mutation = useMutation({
    mutation: (payload: NewsitemInput) => addDraft(payload),

    async onError(AxiosError: AxiosError) {
      serverError.value = {
        status: AxiosError.status as number,
        message: AxiosError.message,
      }
    },

    async onSuccess() {
      serverError.value = null
      queryCache.invalidateQueries({ key: ['drafts'], active: null })
      await router.push({ name: 'home' })
    },
  })

  return { ...mutation, serverError }
})

export const useEditDraft = defineMutation(() => {
  const serverError = ref<ServerError | null>()
  const router = useRouter()
  const queryCache = useQueryCache()

  const mutation = useMutation({
    mutation: (payload: NewsitemInput) => editDraft(payload),

    async onError(AxiosError: AxiosError) {
      serverError.value = {
        status: AxiosError.status as number,
        message: AxiosError.message,
      }
    },

    async onSuccess() {
      serverError.value = null
      queryCache.invalidateQueries({ key: ['drafts'], active: null })
      await router.push({ name: 'home' })
    },
  })

  return { ...mutation, serverError }
})

export const useUpdateStatus = defineMutation(() => {
  const serverError = ref({ id: 0, message: '' })
  const succesMessage = ref({ id: 0, message: '' })
  const queryCache = useQueryCache()

  const mutation = useMutation({
    mutation: async (payload: UpdateStatus) => {
      await updateStatus(payload)
      return payload
    },

    async onError(payload: UpdateStatus) {
      serverError.value = { id: payload.id, message: 'Er is een fout opgetreden' }
      succesMessage.value = { id: 0, message: '' }
    },

    async onSuccess(payload: UpdateStatus) {
      serverError.value = { id: 0, message: '' }
      succesMessage.value = { id: payload.id, message: 'De status is succesvol bijgewerkt' }
      queryCache.invalidateQueries({ key: ['drafts'], active: null })
    },
  })

  return { ...mutation, serverError, succesMessage }
})

import { addDraft, editDraft } from '@/api/newsitems'
import type { AxiosError } from 'axios'
import type { NewsitemInput, ServerError } from '@/types'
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

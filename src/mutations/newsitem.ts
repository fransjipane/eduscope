import { addDraft, editDraft, updateStatus } from '@/api/newsitems'
import type { MessageResponse, NewsitemInput, UpdateStatus } from '@/types'
import { defineMutation, useMutation, useQueryCache } from '@pinia/colada'
import { ref } from 'vue'
import { useRouter } from 'vue-router'

export const useDraft = defineMutation(() => {
  const serverError = ref('')
  const successMessage = ref('')
  const router = useRouter()
  const queryCache = useQueryCache()

  const mutation = useMutation({
    mutation: (payload: NewsitemInput) => addDraft(payload),

    onError(error: MessageResponse) {
      serverError.value = error.response.data.message
      successMessage.value = ''
    },

    async onSuccess(data) {
      successMessage.value = data.data.message
      serverError.value = ''
      queryCache.invalidateQueries({ key: ['drafts'], active: null })
      await router.push({ name: 'home' })
    },
  })

  return { ...mutation, serverError, successMessage }
})

export const useEditDraft = defineMutation(() => {
  const router = useRouter()
  const queryCache = useQueryCache()
  const serverError = ref('')
  const successMessage = ref('')

  const mutation = useMutation({
    mutation: async (payload: NewsitemInput) => {
      return await editDraft(payload)
    },

    onError(error: MessageResponse) {
      serverError.value = error.response.data.message
      successMessage.value = ''
    },

    async onSuccess(data) {
      successMessage.value = data.data.message
      serverError.value = ''
      queryCache.invalidateQueries({ key: ['drafts'], active: null })
      await router.push({ name: 'home' })
    },
  })

  return { ...mutation, serverError, successMessage }
})

export const useUpdateStatus = defineMutation(() => {
  const serverError = ref('')
  const successMessage = ref('')
  const queryCache = useQueryCache()

  const mutation = useMutation({
    mutation: async (payload: UpdateStatus) => {
      return await updateStatus(payload)
    },

    onError(error: MessageResponse) {
      serverError.value = error.response.data.message
      successMessage.value = ''
    },

    onSuccess(data) {
      successMessage.value = data.data.message
      serverError.value = ''
      queryCache.invalidateQueries({ key: ['drafts'], active: null })
    },
  })

  return { ...mutation, serverError, successMessage }
})

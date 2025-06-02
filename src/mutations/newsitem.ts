import { addDraft } from "@/api/newsitems"
import type { AxiosError } from "axios"
import type {  NewsitemInput, ServerError } from "@/types"
import { useMutation } from "@pinia/colada"
import { ref } from "vue"

export const useDraft = () => {
  const serverError = ref<ServerError | null>()

  const mutation =  useMutation({
    mutation: (payload: NewsitemInput) => addDraft(payload),

    async onError(AxiosError: AxiosError) {
    serverError.value = {
      status: AxiosError.status as number,
      message: AxiosError.message,
      }
    },

    onSuccess() {
    serverError.value = null
  }
  })

  return {...mutation, serverError}
}



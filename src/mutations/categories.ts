import type {  CategoryInput } from "@/types"
import { useQueryCache, useMutation } from "@pinia/colada"
import { ref } from "vue"
import { AxiosError } from "axios"
import { updateCategory } from "@/api/categories"

export const useUpdateCategory = () => {
  const serverError = ref<Record<number, string>>({})
  const successMessage = ref<Record<number, string>>({})
  const queryCache = useQueryCache()

  const mutation =  useMutation({
    mutation: async (payload: CategoryInput) => {
      await updateCategory(payload)
      return payload.id
    },

    onError(error: AxiosError, payload: CategoryInput) {
      serverError.value[payload.id] = "Titel is niet aangepast. Kies een nieuwe titel"
      if (!payload.title) serverError.value[payload.id] = 'Titel is verplicht en werd niet ingevuld'
      if (!payload.weight || payload.weight <= 0) serverError.value[payload.id] = 'Gewicht is verplicht en moet groter zijn dan 0'
      successMessage.value[payload.id] = ''
    },

    onSuccess(categoryId: number) {
      successMessage.value[categoryId] = 'Categorie succesvol opgeslagen'
      serverError.value[categoryId] = ''
      queryCache.invalidateQueries({key: ['categories'], active: null})
    },
  })

  return {...mutation, serverError, successMessage}
}

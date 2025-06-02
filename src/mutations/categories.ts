import type {  CategoryInput } from "@/types"
import { useQueryCache, useMutation } from "@pinia/colada"
import { ref } from "vue"
import { AxiosError } from "axios"
import { addCategory, updateCategory } from "@/api/categories"

export const useUpdateCategory = () => {
  const serverError = ref<Record<number, string>>({})
  const successMessage = ref<Record<number, string>>({})
  const queryCache = useQueryCache()

  const mutation =  useMutation({
    mutation: async (payload: CategoryInput) => {
      await updateCategory(payload)
      return payload.id as number
    },

    onError(error: AxiosError, payload: CategoryInput) {
      serverError.value[payload.id as number] = "De titel bestaat al. Kies een andere titel."
      if (!payload.title) serverError.value[payload.id as number] = 'Titel is verplicht en werd niet ingevuld'
      if (!payload.weight || payload.weight <= 0) serverError.value[payload.id as number] = 'Gewicht is verplicht en moet groter zijn dan 0'
      successMessage.value[payload.id as number] = ''
    },

    onSuccess(categoryId: number) {
      successMessage.value[categoryId] = 'Rubriek succesvol opgeslagen'
      serverError.value[categoryId] = ''
      queryCache.invalidateQueries({key: ['categories'], active: null})
    },
  })

  return {...mutation, serverError, successMessage}
}

export const useAddCategory = () => {
  const serverError = ref<Record<number, string>>({})
  const successMessage = ref<Record<number, string>>({})
  const queryCache = useQueryCache()

  const mutation =  useMutation({
    mutation: async (payload: CategoryInput) => {
      await addCategory(payload)
      return payload.id as number
    },

    onError(error: AxiosError, payload: CategoryInput) {
      serverError.value[payload.id as number] = "De titel bestaat al. Kies een andere titel."
      if (!payload.title) serverError.value[payload.id as number] = 'Titel is verplicht en werd niet ingevuld'
      if (!payload.weight || payload.weight <= 0) serverError.value[payload.id as number] = 'Gewicht is verplicht en moet groter zijn dan 0'
      successMessage.value[payload.id as number] = ''
    },

    onSuccess(categoryId: number) {
      successMessage.value[categoryId] = 'Rubriek succesvol opgeslagen'
      serverError.value[categoryId] = ''
      queryCache.invalidateQueries({key: ['categories'], active: null})
    },
  })

  return {...mutation, serverError, successMessage}
}

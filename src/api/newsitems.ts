import { myAxios } from '@/instances/myAxios'
import type { ApiResponse, Newsitem, NewsitemInput } from '@/types'
import { toFormData } from 'axios'

const getDrafts = async () => {
  return await myAxios.get<ApiResponse<Newsitem[]>>('/newsitems')
}

const getDraftById = async (id: string) => {
  return await myAxios.get<ApiResponse<Newsitem>>(`/newsitems/${id}`)
}

const addDraft = async (payload: NewsitemInput) => {
  const formData = toFormData(payload)

  console.log(formData)

  return await myAxios.post(`/newsitems`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  })
}

const editDraft = async (payload: NewsitemInput) => {
  const formData = toFormData(payload)

  console.log(formData)

  return await myAxios.post(`/newsitems/${payload.id}`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  })
}
export { getDrafts, getDraftById, addDraft, editDraft }

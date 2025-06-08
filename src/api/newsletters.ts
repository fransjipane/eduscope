import { myAxios } from '@/instances/myAxios'
import type { ApiResponse, Newsletter, NewsletterInput } from '@/types'

const getNewsletters = async () => {
  return await myAxios.get<ApiResponse<Newsletter[]>>('/newsletters')
}

const addNewsletter = async (payload: NewsletterInput) => {
  return await myAxios.post('/newsletters', payload)
}

const updateNewsletter = async (payload: NewsletterInput) => {
  return await myAxios.patch(`/newsletters/${payload.id}`, payload)
}

const getPreview = async (id: string) => {
  return await myAxios.get(`/newsletters/${id}`)
}

export { getNewsletters, addNewsletter, updateNewsletter, getPreview }

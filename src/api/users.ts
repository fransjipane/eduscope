import { myAxios } from '@/instances/myAxios'
import type { ApiResponse, User } from '@/types'

const getWriters = async () => {
  return await myAxios.get<ApiResponse<User[]>>('/writers')
}

const getAdmins = async () => {
  return await myAxios.get<ApiResponse<User[]>>('/admins')
}

const promoteWriter = async (id: number) => {
  return await myAxios.patch<ApiResponse<User[]>>(`/writers/${id}`)
}

const inviteWriter = async (email: string) => {
  return await myAxios.post(`/writers/invite`, {
    email: email,
  })
}

export { getWriters, getAdmins, promoteWriter, inviteWriter }

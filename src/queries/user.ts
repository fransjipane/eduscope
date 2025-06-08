import { fetchUser } from '@/api/auth'
import { getAdmins, getWriters } from '@/api/users'
import { defineQuery, useQuery } from '@pinia/colada'

export function useUser() {
  const query = useQuery({
    key: () => ['user'],
    query: async () => await fetchUser().then((res) => res.data),
    staleTime: 1000 * 60 * 5,
  })

  return { query }
}

export const useWriters = defineQuery(() => {
  const query = useQuery({
    key: () => ['writers'],
    query: () => getWriters().then((res) => res.data.data),
    staleTime: 1000 * 60 * 5,
  })

  return { ...query }
})

export const useAdmins = defineQuery(() => {
  const query = useQuery({
    key: () => ['admins'],
    query: () => getAdmins().then((res) => res.data.data),
    staleTime: 1000 * 60 * 5,
  })

  return { ...query }
})

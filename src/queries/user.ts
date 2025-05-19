import { fetchUser } from '@/api/auth'
import { useQuery } from '@pinia/colada'

export function useUser() {

  const query =  useQuery({
    key: () => ['user'],
    query: () => fetchUser().then(res => res.data),
    staleTime: 1000 * 60 * 5,
  })

  return {query}
}

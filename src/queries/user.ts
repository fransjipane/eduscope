import { fetchUser } from '@/api/auth'
import { useQuery } from '@pinia/colada'
import { ref } from 'vue'

export function useUser() {
  const hasFetchedSession = ref(false)
  const query =  useQuery({
    key: () => ['user'],
    query: () => fetchUser(),
    staleTime: 1000 * 60 * 5,
  })

  return {hasFetchedSession, query}
}

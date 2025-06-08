import { defineQuery, useQuery } from '@pinia/colada'
import { getNewsletters } from '@/api/newsletters.ts'

export const useNewsletters = defineQuery(() => {
  const query = useQuery({
    key: () => ['newsletters'],
    query: () => getNewsletters().then((res) => res.data.data),
    staleTime: 1000 * 60 * 5,
  })

  return { ...query }
})

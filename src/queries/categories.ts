import { getCategories } from '@/api/categories'
import { defineQuery, useQuery } from '@pinia/colada'

export const useCategories = defineQuery(() => {
  const query = useQuery({
    key: () => ['categories'],
    query: () => getCategories().then((res) => res.data.data),
    staleTime: 1000 * 60 * 5,
  })

  return { ...query }
})

import { getCategories } from "@/api/categories"
import { useQuery } from "@pinia/colada"

export const useCategories = () => {
  const query = useQuery({
    key: () => ['categories'],
    query: () => getCategories().then(res => res.data.data),
    staleTime: 1000 * 60 * 5,

  })

  return {...query}
}

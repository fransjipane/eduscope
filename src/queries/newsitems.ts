import { getDraftById, getDrafts } from '@/api/newsitems'
import { defineQuery, useQuery } from '@pinia/colada'
import { useRoute } from 'vue-router'
import { computed } from 'vue'

export const useDrafts = () => {
  const draftsQuery = useQuery({
    key: () => ['drafts'],
    query: () => getDrafts().then((res) => res.data.data),
    staleTime: 1000 * 60 * 5,
  })

  return { ...draftsQuery }
}

export const useDraftById = (id: string) => {
  return useQuery({
    key: () => ['drafts', id],
    query: () => getDraftById(id).then((res) => res.data.data),
    staleTime: 1000 * 60 * 5,
  })
}

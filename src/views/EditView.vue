<script setup lang="ts">
import NewsitemForm from '@/components/organisms/NewsitemForm.vue'
import { useDraftById } from '@/queries/newsitems.ts'
import { watch } from 'vue'
import { useRoute } from 'vue-router'
import { useTitle } from '@vueuse/core'
import router from '@/router'
const title = useTitle()
title.value = 'Bewerk item'

const route = useRoute()
const { data: newsitem, refetch, isLoading, error } = useDraftById(route.params.id as string)

watch(
  () => route.params.id,
  () => {
    refetch()
  },
)

watch(error, (newError) => {
  if (newError) router.push({ name: 'notFound' })
})
</script>

<template>
  <NewsitemForm v-if="!isLoading" :edit-newsitem="newsitem" />
  <span v-else>Loading...</span>
</template>

<style lang="scss" scoped></style>

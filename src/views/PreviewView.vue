<script setup lang="ts">
import AppArticle from '@/components/organisms/AppArticle.vue'
import { useDraftById } from '@/queries/newsitems'
import { watch } from 'vue'
import { useRoute } from 'vue-router'
import { useTitle } from '@vueuse/core'
import router from '@/router'
const title = useTitle()
title.value = 'Voorbeeld'

const route = useRoute()

const { data: draft, isLoading, refetch, error } = useDraftById(route.params.id as string)

watch(error, (newError) => {
  if (newError) router.push({ name: 'notFound' })
})

watch(
  () => route.params.id,
  () => {
    refetch()
  },
)
</script>

<template>
  <div v-if="!isLoading">
    <AppArticle :newsitem="draft"></AppArticle>
  </div>
  <span v-else>Loading...</span>
</template>

<style lang="scss" scoped></style>

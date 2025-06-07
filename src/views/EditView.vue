<script setup lang="ts">
import NewsitemForm from '@/components/organisms/NewsitemForm.vue'
import { useDraftById } from '@/queries/newsitems.ts'
import { watch } from 'vue'
import { useRoute } from 'vue-router'
import { useTitle } from '@vueuse/core'
const title = useTitle()
title.value = 'Bewerk item'

const route = useRoute()
const { data: newsitem, refetch } = useDraftById(route.params.id as string)

watch(
  () => route.params.id,
  () => {
    refetch()
  },
)
</script>

<template>
  <NewsitemForm :edit-newsitem="newsitem" />
</template>

<style lang="scss" scoped></style>

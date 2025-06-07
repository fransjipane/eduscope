<script setup lang="ts">
import NewsitemForm from '@/components/organisms/NewsitemForm.vue'
import { useDraftById } from '@/queries/newsitems.ts'
import { useRoute } from 'vue-router'

const route = useRoute()
const id = route.params.id as string
const { data: newsitem } = useDraftById(id)
</script>

<template>
  <NewsitemForm :edit-newsitem="newsitem" />
</template>

<style lang="scss" scoped></style>

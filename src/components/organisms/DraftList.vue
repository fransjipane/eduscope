<script setup lang="ts">
import type { Newsitem } from '@/types'
import DraftItem from '@/components/molecules/DraftItem.vue'

defineProps<{
  drafts?: Newsitem[]
}>()
</script>

<template>
  <ul>
    <draft-item :draft="draft" v-for="draft in drafts" :key="draft.id"></draft-item>
  </ul>
</template>

<style lang="scss" scoped>
ul {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;

  @media (min-width: 45rem) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (min-width: 110rem) {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>

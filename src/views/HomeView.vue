<script setup lang="ts">
import DraftList from '@/components/organisms/DraftList.vue'
import { useDrafts } from '@/queries/newsitems'
import { useTitle } from '@vueuse/core'
const title = useTitle()
title.value = 'Concepten'

const { data: drafts, isLoading } = useDrafts()
</script>

<template>
  <section>
    <h1>Mijn concepten</h1>
    <!-- To be component -->
    <DraftList v-if="!isLoading" :drafts="drafts" />
    <span v-else>Loading...</span>
  </section>
</template>

<style lang="scss" scoped></style>

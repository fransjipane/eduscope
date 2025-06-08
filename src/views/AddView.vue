<script setup lang="ts">
import NewsitemForm from '@/components/organisms/NewsitemForm.vue'
import { useTitle } from '@vueuse/core'
const title = useTitle()
title.value = 'Nieuw item'
</script>

<template>
  <NewsitemForm />
</template>

<style lang="scss" scoped></style>

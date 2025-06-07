<script setup lang="ts">
import { useTitle } from '@vueuse/core'
const title = useTitle()
title.value = '404: Niet gevonden'
</script>

<template>
  <div>
    <h1>Pagina niet gevonden</h1>
    <p></p>
  </div>
</template>

<style scoped lang="scss"></style>

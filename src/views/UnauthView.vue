<script setup lang="ts">
import { useTitle } from '@vueuse/core';
useTitle().value = "Unauthorized"

</script>

<template>
  <h1>Ongemachtigd</h1>
  <p>Je bent niet gemacht om deze pagina te betreden.</p>
  <RouterLink :to="{ name: 'home' }">Ga naar home</RouterLink>
</template>

<style lang="scss" scoped></style>

<script setup lang="ts">
import AppHeader from '@/components/organisms/AppHeader.vue'
import AppAside from '@/components/organisms/AppAside.vue';
import { ref } from 'vue';

const isAsideOpen = ref(false)
</script>

<template>
  <AppHeader @toggle-menu="isAsideOpen = !isAsideOpen" :menu-open="isAsideOpen" />
  <AppAside :open="isAsideOpen" @close="isAsideOpen = false"></AppAside>
  <RouterView id="main" class=" container" />
</template>

<style lang="scss" scoped></style>

<script setup lang="ts">
import AppHeader from '@/components/organisms/AppHeader.vue'
import AppAside from '@/components/organisms/AppAside.vue';
import { ref } from 'vue';
import AppFooter from './components/organisms/AppFooter.vue';

const isAsideOpen = ref(false)
</script>

<template>
  <AppHeader @toggle-menu="isAsideOpen = !isAsideOpen" :menu-open="isAsideOpen" />
  <main id="main" class="container">
    <AppAside :open="isAsideOpen" @close="isAsideOpen = false"></AppAside>
    <div class="main-content">
      <RouterView />
    </div>
  </main>
  <AppFooter />
</template>

<style lang="scss" scoped>
.main-content {
  height: 100%;
}

@media (min-width: 60rem) {
  main {
    display: grid;
    grid-template-columns: 15rem 1fr;
    gap: 0;
  }

  .main-content {
    padding-left: 1rem;
  }
}
</style>

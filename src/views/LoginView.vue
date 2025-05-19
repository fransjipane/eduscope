<script setup lang="ts">
import LoginForm from '@/components/organisms/LoginForm.vue';
import { useTitle } from '@vueuse/core';
useTitle().value = "Login"

</script>

<template>
  <main class="center-container">
    <LoginForm/>
  </main>
</template>

<style lang="scss" scoped>

</style>

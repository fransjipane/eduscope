<script setup lang="ts">
import LoginForm from '@/components/organisms/LoginForm.vue';
import { useTitle } from '@vueuse/core';
useTitle().value = "Login"

</script>

<template>
  <div class="center-container">
    <LoginForm />
  </div>
</template>

<style lang="scss" scoped></style>

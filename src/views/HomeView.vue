<script setup lang="ts">
import { useAuthStore } from '@/stores/authStore'

const {user} = useAuthStore()

</script>

<template>
  <main>
    <h1>Welcome back, {{ user?.first_name }}!</h1>
  </main>
</template>

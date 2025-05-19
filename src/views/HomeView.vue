<script setup lang="ts">
import { useAuth } from '@/composables/auth'
import router from '@/router'
import { useQueryCache } from '@pinia/colada'
import { toRef, watch } from 'vue'

const { logout, hasFetchedSession, logoutStatus } = useAuth()
const queryCache = useQueryCache()
const user = toRef(queryCache.getQueryData(['user']))

watch(logoutStatus, async (status) => {
  if (status === 'success') {
    router.push({name: 'login'})
  }
})

const handleLogout = async () => {
    logout()
    hasFetchedSession.value = false
    router.push({name: 'login'})
}
</script>

<template>
  <main>
    <button @click="handleLogout">Uitloggen</button>
    {{ user }}
  </main>
</template>

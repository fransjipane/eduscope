<script setup lang="ts">
import LoginForm from '@/components/organisms/LoginForm.vue';
import { useTitle } from '@vueuse/core';
useTitle().value = "Login"

/* const router = useRouter()
const { login, loginError, loginStatus } = useAuth()

const submitted = ref(false)
const credentials = ref<{email: string, password: string}>({email: '', password: ''})

const emailError = computed(() => {
  if (!submitted.value) return null
  if (!credentials.value.email) return 'E-mailadres is verplicht.'
  if (!emailRegex.test(credentials.value.email)) return 'Ongeldig e-mailadres.'
  return null
})


watch(loginStatus, async (status) => {
  if (status === 'success') {
    router.push({ name: 'home' })
  }
})

const sendForm = async () => {
  submitted.value = true
  if (emailError.value) return
  login(credentials.value)
} */



</script>

<template>
  <main>
    <LoginForm/>
  </main>
</template>

<style lang="scss" scoped>

</style>

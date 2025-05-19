<script setup lang="ts">
import ErrorLabel from '@/components/atoms/ErrorLabel.vue';
import { useAuth } from '@/composables/auth';
import { emailRegex } from '@/types';
import { useTitle } from '@vueuse/core';
import { computed, ref, watch } from 'vue';
import { useRouter } from 'vue-router';
useTitle().value = "Login"

const router = useRouter()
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
}



</script>

<template>
  <main>
    <form @submit.prevent="sendForm">
      <h1>Login</h1>
      <p>Vul jouw e-mail en wachtwoord in om in te loggen.</p>
      <div v-if="loginError">
        <ErrorLabel>Ongeldige gegevens. Probeer opnieuw</ErrorLabel>
      </div>
      <div class="input">
        <label for="email">
          E-mail
          <ErrorLabel v-if="emailError">{{ emailError }}</ErrorLabel>
        </label>
        <input type="text" name="email" id="email" v-model.lazy="credentials.email">
      </div>
      <div class="input">
        <label for="password">Wachtwoord</label>
        <input type="password" name="password" id="password" v-model.trim="credentials.password">
      </div>
      <div class="input">
        <button type="submit">Log in</button>
      </div>
    </form>
  </main>
</template>

<style lang="scss" scoped>

</style>

<script lang="ts" setup>
import { computed, ref, watch } from 'vue';
import FormField from '../molecules/FormField.vue';
import { emailRegex } from '@/types';
import { useAuth } from '@/composables/auth';
import router from '@/router';
import ErrorLabel from '../atoms/ErrorLabel.vue';

const { login, loginServerError, loginStatus } = useAuth()

const email = ref('')
const password = ref('')
const credentials = computed(() => {return {email: email.value, password: password.value}})
const submitted = ref(false)

const emailError = computed(() => {
  if (!submitted.value) return ''
  if (!credentials.value.email) return 'E-mailadres is verplicht en werd niet ingevuld.'
  if (!emailRegex.test(credentials.value.email)) return 'Ongeldig e-mailadres.'
  return ''
})

const passwordError = computed(() => {
  if (!submitted.value) return ''
  if (!credentials.value.password) return 'Wachtwoord is verplicht en werd niet ingevuld.'
  return ''
})

const serverError = computed(() => {
  if (loginServerError.value?.status === 401) {
    return "Onjuiste gegevens. Probeer nog eens opnieuw."
  }

  return ''
})

watch(loginStatus, async (status) => {
  if (status === "success") {
    router.push({ name: 'home' })
  }
})

const tryLogin = () => {
  submitted.value = true
  if (emailError.value || passwordError.value) return
  login(credentials.value)
}

</script>

<template>
  <form @submit.prevent="tryLogin" novalidate>
  <h2>Aanmelden</h2>
  <ErrorLabel v-if="serverError">{{ serverError }}</ErrorLabel>
  <FormField id="email"
             v-model="email"
             type="email"
             :required="true"
             label="E-mail"
             :error="emailError"></FormField>
  <FormField id="password"
             v-model="password"
             type="password"
             :required="true"
             label="Wachtwoord"
             :error="passwordError"></FormField>
  <button type="submit">Aanmelden</button>
</form>
</template>

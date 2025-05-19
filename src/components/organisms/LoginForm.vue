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
  <h1>Aanmelden</h1>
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
  <div class="register">
    <p>Nog geen account? <a href="#">Registreer hier</a></p>
  </div>
</form>
</template>

<style lang="scss" scoped>
  form {
    display: flex;
    flex-direction: column;
    align-items: center;
    max-width: 30rem;
    min-height: 20rem;
    width: 100%;
    padding: 1.2rem;
    margin: auto 0;
    box-shadow: 0px 10px 15px 0px rgba(0,0,0,0.35);
    border-radius: 10px;

    .register {
      margin-top: 2rem;
      text-align: center;
    }

    h1 {
      width: 75%;
      text-align: center;
      border-bottom: 2px solid var(--color-primary);
      font-size: 1.75rem;
      padding-bottom: .75rem;
      margin-bottom: 2rem;
      font-weight: 600;
    }

    button {
      width: 100%;
    }
  }

  @media (min-width: 30rem) {
    form {
      padding: 3rem;
    }
  }
</style>

<script setup lang="ts">
import { useAuthStore } from '@/stores/authStore';
import { useTitle } from '@vueuse/core';
import { storeToRefs } from 'pinia';
import { ref } from 'vue';
import { useRouter } from 'vue-router';

useTitle().value = "Login"

const router = useRouter()

const { user } = storeToRefs(useAuthStore())
const userData = ref({...user.value })

const updateUser = function () {
  user.value = { ...userData.value }
  router.push({name: 'admin'})
}

</script>

<template>
  <main>
    <form @submit.prevent="">
      <h1>Login</h1>
      <p>Vul jouw e-mail en wachtwoord in om in te loggen.</p>
      <div class="input">
        <label for="email">E-mail</label>
        <input type="text" name="email" id="email" v-model.lazy="userData.email">
      </div>
      <div class="input">
        <label for="password">Wachtwoord</label>
        <input type="password" name="password" id="password" v-model.trim="userData.password">
      </div>
      <div class="input">
        <button @click.prevent="updateUser" type="submit">Log in</button>
      </div>
    </form>
  </main>
</template>

<style lang="scss" scoped>

</style>

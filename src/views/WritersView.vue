<template>
  <div v-if="!pageLoading">
    <div class="top">
      <h1>Gebruiker beheer</h1>
      <button @click="openDialog" type="button">Uitnodigen</button>
    </div>
    <section class="writers">
      <div class="heading">
        <h2>Redacteurs</h2>
        <p>Promoveer redacteurs naar administrators</p>
      </div>
      <ul>
        <UserCard
          v-for="writer in writers"
          :key="writer.id"
          :user="writer"
          :promote="true"
        ></UserCard>
      </ul>
    </section>
    <section class="admins">
      <div class="heading">
        <h2>Administrators</h2>
      </div>
      <ul>
        <UserCard v-for="admin in admins" :key="admin.id" :user="admin" :promote="false"></UserCard>
      </ul>
    </section>
  </div>
  <div v-else>
    <span>Loading...</span>
  </div>
  <dialog ref="dialog">
    <button @click="closeDialog" type="button" class="close">Sluiten</button>
    <form @submit.prevent="handleInvite" novalidate>
      <h2>Redacteur uitnodigen</h2>
      <ErrorAlert v-if="serverError">{{ serverError }}</ErrorAlert>
      <SuccessAlert v-if="successMessage">{{ successMessage }}</SuccessAlert>
      <FormField
        v-model="email"
        id="email"
        label="E-mail"
        :error="emailError"
        type="email"
        :required="true"
      ></FormField>
      <button type="submit">Uitnodigen</button>
    </form>
  </dialog>
</template>

<script setup lang="ts">
import UserCard from '@/components/molecules/UserCard.vue'
import { useAdmins, useWriters } from '@/queries/user'
import { computed, ref, useTemplateRef } from 'vue'
import FormField from '@/components/molecules/FormField.vue'
import { useInviteWriter } from '@/mutations/users.ts'
import SuccessAlert from '@/components/atoms/SuccessAlert.vue'
import ErrorAlert from '@/components/atoms/ErrorAlert.vue'
import { useTitle } from '@vueuse/core'
const title = useTitle()
title.value = 'Redacteurs'

const { data: writers, isLoading: writersLoading } = useWriters()
const { data: admins, isLoading: adminsLoading } = useAdmins()
const { mutate: inviteWriter, successMessage, serverError } = useInviteWriter()

const pageLoading = computed(() => writersLoading.value && adminsLoading.value)

const email = ref('')
const submitted = ref(false)

const emailError = computed(() => {
  if (!submitted.value) return ''
  if (!email.value) return 'E-mail is verplicht en werd niet ingevuld.'
  return ''
})

const dialog = useTemplateRef('dialog')

const openDialog = () => {
  dialog.value?.showModal()
}

const closeDialog = () => {
  dialog.value?.close()
  successMessage.value = ''
}

const handleInvite = () => {
  submitted.value = true
  if (emailError.value) return
  inviteWriter(email.value)
  email.value = ''
  submitted.value = false

  setTimeout(() => {
    successMessage.value = ''
  }, 6000)
}
</script>

<style lang="scss" scoped>
.top {
  h1 {
    font-weight: 300;
  }

  @media (min-width: 30rem) {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }
}

section {
  .heading {
    margin: 1rem 0;
  }

  h2 {
    font-weight: 500;
  }

  p {
    margin: 0.6rem 0 0 0;
  }
}

form h2 {
  margin-bottom: 1.2rem;
}

ul {
  display: grid;
  grid-template-columns: 1fr;
  align-items: start;
  gap: 1rem;

  @media (min-width: 40rem) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (min-width: 80rem) {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>

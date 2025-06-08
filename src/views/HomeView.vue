<script setup lang="ts">
import DraftList from '@/components/organisms/DraftList.vue'
import { useDrafts } from '@/queries/newsitems'
import { useTitle } from '@vueuse/core'
import ErrorAlert from '@/components/atoms/ErrorAlert.vue'
import SuccessAlert from '@/components/atoms/SuccessAlert.vue'
import { useUpdateStatus } from '@/mutations/newsitem.ts'
const title = useTitle()
title.value = 'Concepten'

const { data: drafts, isLoading } = useDrafts()
const { serverError, successMessage } = useUpdateStatus()
</script>

<template>
  <section>
    <h1>Mijn concepten</h1>
    <ErrorAlert v-if="serverError">{{ serverError }}</ErrorAlert>
    <SuccessAlert v-if="successMessage">{{ successMessage }}</SuccessAlert>
    <DraftList v-if="!isLoading && drafts && drafts.length > 0" :drafts="drafts" />

    <span v-else-if="!isLoading && drafts && drafts.length === 0" role="alert">
      Je hebt nog geen concepten.
      <router-link :to="{ name: 'add' }">Maak een concept</router-link>
    </span>

    <span v-else-if="isLoading">Loading...</span>
  </section>
</template>

<style lang="scss" scoped></style>

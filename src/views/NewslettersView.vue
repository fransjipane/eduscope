<script setup lang="ts">
import { useTitle } from '@vueuse/core'
import { useNewsletters } from '@/queries/newsletters.ts'
import NewsletterItem from '@/components/molecules/NewsletterItem.vue'
import { useUpdateNewsletter } from '@/mutations/newsletters.ts'
import ErrorAlert from '@/components/atoms/ErrorAlert.vue'
import SuccessAlert from '@/components/atoms/SuccessAlert.vue'

const title = useTitle()
title.value = 'Nieuwsbrieven'

const { data: newsletters, isLoading } = useNewsletters()
const { serverError, successMessage } = useUpdateNewsletter()
</script>

<template>
  <h1>Nieuwsbrieven</h1>
  <ErrorAlert v-if="serverError">{{ serverError }}</ErrorAlert>
  <SuccessAlert v-if="successMessage">{{ successMessage }}</SuccessAlert>
  <ul class="newsletter-list" v-if="!isLoading">
    <NewsletterItem
      :newsletter="newsletter"
      class="newsletter"
      v-for="newsletter in newsletters"
      :key="newsletter.id"
    >
    </NewsletterItem>
  </ul>
  <span v-else>Loading...</span>
</template>

<style scoped lang="scss">
.newsletter-list {
  display: grid;
  grid-template-columns: 1fr;
  align-items: start;
  gap: 1rem;

  @media (min-width: 40rem) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (min-width: 110rem) {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>

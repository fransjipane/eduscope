<template>
  <h1>Beheer rubrieken</h1>
  <ul v-if="categories">
    <li v-for="category in categories" :key="category.id">
      <form @submit.prevent="updateCategory(category)" novalidate>
        <h2>{{ category.title }}</h2>
        <SuccessAlert v-if="successMessage[category.id]">
          {{ successMessage[category.id] }}
        </SuccessAlert>
        <ErrorAlert v-if="serverError[category.id]">
          {{ serverError[category.id] }}
        </ErrorAlert>
        <FormField type="text" v-model="category.title" :label="'Titel'" :id="'title-' + category.id" :required="true"
          :error="''">
        </FormField>
        <FormField type="number" v-model="category.weight" :label="'Gewicht'" :id="'weight-' + category.id"
          :required="true" :error="''"></FormField>
        <button type="submit">Opslaan</button>
      </form>
    </li>
  </ul>
  <span v-else>Loading...</span>
</template>

<script setup lang="ts">
import ErrorAlert from '@/components/atoms/ErrorAlert.vue';
import FormField from '@/components/molecules/FormField.vue';
import { useCategories } from '@/queries/categories';
import { useUpdateCategory } from '@/mutations/categories';
import type { CategoryInput } from '@/types';
import SuccessAlert from '@/components/atoms/SuccessAlert.vue';

const { data: categories } = useCategories()

const { mutate: update, serverError, successMessage } = useUpdateCategory()

const updateCategory = async (category: CategoryInput) => {
  update(category)

  setTimeout(() => {
    successMessage.value[category.id] = ''
  }, 3000)
}
</script>

<style lang="scss" scoped>
ul {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;

  @media (min-width: 30rem) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (min-width: 50rem) {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>

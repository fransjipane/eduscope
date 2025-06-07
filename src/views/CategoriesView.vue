<template>
  <div class="top">
    <h1>Beheer rubrieken</h1>
    <button @click="openDialog">Nieuwe rubriek</button>
  </div>
  <ul v-if="categories">
    <li v-for="category in categories" :key="category.id">
      <CategoryForm :new="false" :category="category" />
    </li>
  </ul>
  <span v-else>Loading...</span>
  <dialog ref="dialog">
    <button @click="closeDialog" class="close">Sluiten</button>
    <CategoryForm
      :new="true"
      :category="{ id: 0, title: 'Nieuwe rubriek', weight: 0 }"
    ></CategoryForm>
  </dialog>
</template>

<script setup lang="ts">
import CategoryForm from '@/components/organisms/CategoryForm.vue'
import { useCategories } from '@/queries/categories'
import { useTemplateRef } from 'vue'
import { useTitle } from '@vueuse/core'
const title = useTitle()
title.value = 'Rubrieken'

const { data: categories } = useCategories()

const dialog = useTemplateRef('dialog')

const openDialog = () => {
  dialog.value?.showModal()
}

const closeDialog = () => {
  dialog.value?.close()
}
</script>

<style lang="scss" scoped>
.top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;

  h1 {
    margin: 0;
  }

  button {
    box-shadow: unset;
  }
}

ul {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
  align-items: start;

  li {
    padding: 1rem;
    border: var(--border-blue);
  }

  @media (min-width: 30rem) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (min-width: 50rem) {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>

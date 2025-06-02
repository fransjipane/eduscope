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
    <button @click="closeDialog">Sluiten</button>
    <CategoryForm :new="true" :category="{ id: 0, title: 'Nieuwe rubriek', weight: 0 }"></CategoryForm>
  </dialog>
</template>

<script setup lang="ts">
import CategoryForm from '@/components/organisms/CategoryForm.vue';
import { useCategories } from '@/queries/categories';
import { useTemplateRef } from 'vue';

const { data: categories } = useCategories()

const dialog = useTemplateRef('dialog')

const openDialog = () => {
  dialog.value?.showModal()
};

const closeDialog = () => {
  dialog.value?.close();
};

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

dialog {
  border: none;
  border-radius: 8px;
  padding: 1rem;
  max-width: 400px;
  width: 100%;
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  margin: 0;

  button {
    position: absolute;
    top: 0;
    right: 0;
    margin: 1rem 1rem 0 0;
  }
}

dialog::backdrop {
  background: rgba(0, 0, 0, 0.5);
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

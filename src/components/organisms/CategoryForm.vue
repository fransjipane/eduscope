<template>
  <form @submit.prevent="handleForm" novalidate>
    <h2>{{ category.title }}</h2>
    <SuccessAlert v-if="alertSuccess">{{ alertSuccess }}</SuccessAlert>
    <ErrorAlert v-if="alertError">{{ alertError }}</ErrorAlert>
    <FormField
      type="text"
      v-model="title"
      :label="'Titel'"
      :id="'title-' + category.id"
      :required="true"
      :error="''"
    >
    </FormField>
    <FormField
      type="number"
      v-model="weight"
      :label="'Gewicht'"
      :id="'weight-' + category.id"
      :required="true"
      :error="''"
    ></FormField>
    <button type="submit">Opslaan</button>
  </form>
  <button class="delete-button" v-if="!props.new" @click="handleDelete">Verwijder</button>
</template>

<script setup lang="ts">
import ErrorAlert from '@/components/atoms/ErrorAlert.vue'
import FormField from '@/components/molecules/FormField.vue'
import { useAddCategory, useDeleteCategory, useUpdateCategory } from '@/mutations/categories'
import type { Category } from '@/types'
import SuccessAlert from '@/components/atoms/SuccessAlert.vue'
import { computed, ref } from 'vue'

const props = defineProps<{
  category: Category
  new: boolean
}>()

const title = ref(props.category.title)
const weight = ref(props.category.weight)
const newCategory = computed(() => {
  return {
    id: props.category.id,
    title: title.value,
    weight: weight.value,
  }
})
const submitted = ref(false)

const error = computed(() => {
  if (!submitted.value) return ''
  if (title.value === props.category.title && weight.value === props.category.weight)
    return 'Er zijn geen wijzigingen. Pas mintens de titel of gewicht aan.'
  if (!title.value) return 'Titel is verplicht en werd niet ingevuld.'
  if (weight.value <= 0) return 'Gewicht moet minstens groter zijn dan 0'
  return ''
})

const { mutate: update, serverError, successMessage } = useUpdateCategory()
const { mutate: addCategory, serverError: addError, successMessage: addSucces } = useAddCategory()
const { mutate: deleteCategory, serverError: deleteError } = useDeleteCategory()

const alertSuccess = computed(
  () =>
    successMessage.value[props.category.id as number] ||
    addSucces.value[props.category.id as number] ||
    '',
)

const alertError = computed(
  () =>
    error.value ||
    serverError.value[props.category.id as number] ||
    addError.value[props.category.id as number] ||
    deleteError.value.message ||
    '',
)

const handleDelete = () => {
  deleteCategory(props.category.id as number)
}

const handleForm = () => {
  submitted.value = true
  if (error.value) return
  if (props.new) {
    addCategory(newCategory.value)
  } else update(newCategory.value)
  submitted.value = false

  setTimeout(() => {
    successMessage.value[newCategory.value.id as number] = ''
  }, 6000)
}
</script>

<style lang="scss" scoped>
form {
  display: flex;
  flex-direction: column;
  height: 100%;

  h2 {
    margin-bottom: 1.1rem;
    font-weight: 700;
  }
}

button {
  box-shadow: unset;
  margin-top: auto;
  width: 100%;
}

.delete-button {
  background-color: var(--color-primary);
  margin-top: 0.5rem;

  &:hover {
    background-color: var(--color-primary-focus);
  }
}
</style>

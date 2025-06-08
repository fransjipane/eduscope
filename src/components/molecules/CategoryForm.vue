<script setup lang="ts">
import { useCategories } from '@/queries/categories.ts'
import { computed, onMounted, ref } from 'vue'
import type { Category } from '@/types'
import ErrorAlert from '@/components/atoms/ErrorAlert.vue'
import { useUpdateNewsletter } from '@/mutations/newsletters.ts'

const props = defineProps<{
  newsletterCategories: Category[]
  newsletterId: number
}>()

const { data: categories } = useCategories()
const { mutate: updateNewsletter } = useUpdateNewsletter()
const selectedCategoryIds = ref<number[]>([0])
onMounted(() => {
  selectedCategoryIds.value = props.newsletterCategories.map((cat) => cat.id as number)
})

const error = computed(() => {
  if (selectedCategoryIds.value.length <= 0) return 'Selecteer minstens 1 rubriek'
  return ''
})
const update = () => {
  if (error.value) return
  updateNewsletter({
    id: props.newsletterId,
    categories: selectedCategoryIds.value,
  })
}
</script>

<template>
  <form @submit.prevent="update">
    <ErrorAlert v-if="error">{{ error }}</ErrorAlert>
    <div v-for="category in categories" :key="category.id" class="checkbox-item">
      <label>
        <input type="checkbox" :value="category.id" v-model="selectedCategoryIds" />
        {{ category.title }}
      </label>
    </div>
    <button type="submit">Rubrieken bijwerken</button>
  </form>
</template>

<style scoped lang="scss">
.checkbox-item {
  margin-bottom: 0.75rem;

  label {
    display: flex;
    justify-content: space-between;
    align-items: center;
    cursor: pointer;
    padding: 0.5rem 0.75rem;
    border: 1px solid #e2e8f0;
    border-radius: 0.375rem;
    transition: background-color 0.2s ease;

    &:hover {
      background-color: #f8fafc;
    }

    // Checked state styling
    &:has(input:checked) {
      background-color: #f0f9ff;
      border-color: #3b82f6;
    }
  }

  input[type='checkbox'] {
    width: 1.125rem;
    height: 1.125rem;
    cursor: pointer;
  }
}
</style>

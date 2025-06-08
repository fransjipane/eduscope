<script setup lang="ts">
import FormField from '@/components/molecules/FormField.vue'
import AppStatus from '@/components/atoms/AppStatus.vue'
import CategoryForm from '@/components/molecules/CategoryForm.vue'
import { getPreview } from '@/api/newsletters.ts'
import type { Newsletter } from '@/types'
import { useUpdateNewsletter } from '@/mutations/newsletters.ts'
import { ref } from 'vue'

const props = defineProps<{
  newsletter: Newsletter
}>()

const { mutate: updateNewsletter, serverError, successMessage } = useUpdateNewsletter()

const send_at = ref(props.newsletter.send_at)
const categoryIds = props.newsletter.categories.map((c) => c.id) as number[]
const categories = ref<number[]>(categoryIds)
const status = ref<'DECLINED' | 'READY' | 'DRAFT'>(props.newsletter.status)

const toggleStatus = () => {
  if (status.value === 'READY') {
    status.value = 'DECLINED'
  } else {
    status.value = 'READY'
  }
  updateNewsletter({
    id: props.newsletter.id,
    status: status.value,
  })
}

const update = () => {
  updateNewsletter({
    id: props.newsletter.id,
    send_at: send_at.value,
    categories: categories.value,
    status: status.value,
  })
}

const loading = ref(false)
const sendPreview = () => {
  const loading = ref(true)
  getPreview(props.newsletter.id.toString())
    .then(() => (successMessage.value = 'Voorbeeld succesvol verzonden'))
    .catch(() => (serverError.value = 'Fout bij het versturen van een voorbeeld'))
    .finally(() => (loading.value = false))
}
</script>

<template>
  <li>
    <AppStatus :status="newsletter.status" />
    <h2>{{ `Nieuwsbrief #${newsletter.id}` }}</h2>
    <form @submit.prevent="update" novalidate>
      <FormField
        id="send_at"
        label="Verstuur op"
        error=""
        type="datetime-local"
        :required="true"
        :min="new Date().toISOString().slice(0, 16)"
        v-model="send_at"
      />
      <button type="submit">Tijd opslaan</button>
    </form>
    <div class="categories">
      <h3>Rubrieken</h3>
      <CategoryForm :newsletter-id="newsletter.id" :newsletter-categories="newsletter.categories" />
    </div>
    <div class="buttons">
      <button @click="toggleStatus" type="button">
        {{ newsletter.status === 'READY' ? 'Weigeren' : 'Goedkeuren' }}
      </button>
      <button :disabled="loading" @click="sendPreview" type="button">
        {{ loading ? 'Even geduld...' : 'Verstuur voorbeeld' }}
      </button>
    </div>
  </li>
</template>

<style scoped lang="scss">
li {
  display: flex;
  flex-direction: column;
  padding: 1rem;
  border: var(--border-blue);

  h2 {
    font-weight: 700;
  }

  .categories {
    margin-top: 1.2rem;
    h3 {
      margin-bottom: 0.8rem;
    }
  }

  .buttons {
    margin-top: 1.5rem;
    display: flex;
    flex-direction: row;
    gap: 0.9rem;

    button {
      flex: 1;

      &:nth-child(2) {
        background-color: var(--color-primary);
        color: var(--color-text-white);

        &:hover {
          background-color: var(--color-primary-focus);
        }
      }
    }
  }
}
</style>

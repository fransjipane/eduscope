<template>
  <li>
    <ErrorAlert v-if="serverError.message">{{ serverError.message }}</ErrorAlert>
    <div class="content">
      <h3>{{ user.first_name + " " + user.last_name }}</h3>
      <button v-if="promote" @click="promoteWriter(user.id)">Promoveer</button>
    </div>
  </li>
</template>

<script setup lang="ts">
import type { User } from '@/types';
import ErrorAlert from '../atoms/ErrorAlert.vue';
import { usePromoteWriter } from '@/mutations/users';

defineProps<{
  user: User,
  promote: boolean
}>()

const { mutate: promoteWriter, serverError } = usePromoteWriter()

</script>

<style lang="scss" scoped>
li {
  display: flex;
  flex-direction: column;
  padding: 1rem;
  border: var(--border-blue);

  .content {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;

    h3 {
      font-weight: 700;
      font-size: clamp(1.1rem, 5vw, 1.3em);
    }

    button {
      box-shadow: unset;
    }
  }
}
</style>

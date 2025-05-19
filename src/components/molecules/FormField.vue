<script setup lang="ts">
import type { InputTypeHTMLAttribute } from 'vue';
import ErrorLabel from '../atoms/ErrorLabel.vue';

defineProps<{
  id: string,
  label: string,
  error: string,
  type: InputTypeHTMLAttribute,
  required: boolean
}>()

const model = defineModel()
</script>

<template>
  <div class="input">
    <label :for="id">
    <span class="field-label">{{ label }}</span>
    <ErrorLabel class="field-error" v-if="error">{{ error }}</ErrorLabel>
    </label>
    <input v-model="model"
       :type="type" :id="id" :required="required">
  </div>


</template>

<style lang="scss" scoped>
  .input {
    display: flex;
    flex-direction: column;
    width: 100%;
    gap: .5rem;
    margin-bottom: 1.5rem;
  }

  .field-label {
    font-weight: 500;
  }

  .field-error {
    font-size: .9rem;
  }

  span {
    display: block;
  }

  input {
    border: 1px solid #949494;
    outline: 1px solid transparent;
    border-radius: 5px;
  }

  input:focus {
    outline: 2px solid var(--color-accent);
    border-color: var(--color-accent);
  }
</style>

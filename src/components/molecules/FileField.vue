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

const emit = defineEmits(['update:modelValue'])

function onChange(e: Event) {
  const file = (e.target as HTMLInputElement).files?.[0]
  if (file) {
    emit('update:modelValue', file)
  }
}

const model = defineModel<File | string | null>()
</script>

<template>
  <div class="input">
    <label :for="id">
      <span class="field-label">{{ label }}</span>
      <ErrorLabel class="field-error" v-if="error">{{ error }}</ErrorLabel>
    </label>
    <input @change="onChange($event)" v-model="model" :type="type" :id="id" :required="required">
  </div>


</template>

<style lang="scss" scoped>
.input {
  display: flex;
  flex-direction: column;
  width: 100%;
  gap: .5rem;
  margin-bottom: 1rem;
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
</style>

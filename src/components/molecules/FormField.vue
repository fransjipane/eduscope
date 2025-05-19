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
  <label :for="id">
    <span class="field-label">{{ label }}</span>
    <ErrorLabel class="field-error" v-if="error">{{ error }}</ErrorLabel>
    <input v-model="model"
       :type="type" :id="id" :required="required">
  </label>

</template>

<style lang="scss" scoped>
span {
  display: block;
}
</style>

<script setup lang="ts">
import type { InputTypeHTMLAttribute } from 'vue'
import ErrorLabel from '../atoms/ErrorLabel.vue'

defineProps<{
  id: string
  label: string
  error: string
  type: InputTypeHTMLAttribute
  required: boolean
  autofocus?: boolean
  min?: string
}>()

const model = defineModel()
</script>

<template>
  <div class="input">
    <label :for="id">
      <span class="field-label">{{ label }}</span>
      <ErrorLabel class="field-error" v-if="error">{{ error }}</ErrorLabel>
    </label>
    <input
      :min="min"
      :autofocus="autofocus"
      v-model="model"
      :type="type"
      :id="id"
      :required="required"
    />
  </div>
</template>

<style lang="scss" scoped>
span {
  display: block;
}
</style>

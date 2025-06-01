<script setup lang="ts">
import ErrorLabel from '../atoms/ErrorLabel.vue';

defineProps<{
  id: string,
  label: string,
  error: string,
  required: boolean
}>()

const model = defineModel<string>()
</script>

<template>
  <div class="input">
    <label :for="id">
      <span class="field-label">{{ label }}</span>
      <ErrorLabel class="field-error" v-if="error">{{ error }}</ErrorLabel>
    </label>
    <textarea v-model="model" :id="id" :required="required" rows="8"></textarea>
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

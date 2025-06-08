<template>
  <div v-if="model" class="input-group">
    <label class="field-label" :for="id"
      ><span class="field-label"></span>
      {{ label }}
      <ErrorLabel class="field-error" v-if="error">{{ error }}</ErrorLabel>
    </label>

    <div class="inputs">
      <div class="input">
        <label for="url">URL</label>
        <input type="text" id="url" v-model="model.url" :required="required" />
      </div>

      <div class="input">
        <label for="text">Tekst</label>
        <input type="text" id="text" v-model="model.text" :required="required" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Link } from '@/types'
import ErrorLabel from '../atoms/ErrorLabel.vue'

defineProps<{
  id: string
  label: string
  error: string
  required: boolean
}>()

const model = defineModel<Link>()
</script>

<style lang="scss" scoped>
.input-group {
  width: 100%;
  gap: 0.5rem;
  margin: 1rem 0;

  .inputs {
    display: flex;
    flex-direction: row;
    gap: 0.5rem;
    width: 100%;

    .input {
      flex: 1;
    }
  }
}

.field-label {
  font-weight: 500;
}

.field-error {
  font-size: 0.9rem;
}

span {
  display: block;
}
</style>

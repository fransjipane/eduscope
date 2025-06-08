<script setup lang="ts">
import { onMounted, useTemplateRef } from 'vue'
const alertRef = useTemplateRef('alertRef')
onMounted(() => {
  if (alertRef.value) {
    alertRef.value.scrollIntoView({ behavior: 'smooth', block: 'start' })
    alertRef.value.focus()
  }
})
</script>

<template>
  <div ref="alertRef" class="alert" role="alert">
    <p>
      <slot></slot>
    </p>
  </div>
</template>

<style lang="scss" scoped>
.alert {
  padding: 0.75rem 1.25rem;
  margin-bottom: 1rem;
  background-color: var(--alert-background);
  color: var(--alert-text);
}
</style>

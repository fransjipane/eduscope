<script lang="ts" setup>
import { onMounted, ref, useTemplateRef } from 'vue'
import IconCross from '@/components/icons/IconCross.vue'

const alertRef = useTemplateRef('alertRef')

onMounted(() => {
  if (alertRef.value) {
    alertRef.value.scrollIntoView({ behavior: 'smooth', block: 'start' })
    alertRef.value.focus()
  }
})
</script>
>

<template>
  <div ref="alertRef" class="alert" role="alert">
    <p>
      <slot></slot>
    </p>
    <button type="button" aria-label="Sluiten">
      <span class="visually-hidden">Sluiten</span><IconCross class="cross" />
    </button>
  </div>
</template>

<style lang="scss" scoped>
.alert {
  padding: 0.75rem 1.25rem;
  margin-bottom: 1rem;
  background-color: var(--succes-background);
  color: var(--succes-text);
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
}

.cross {
  color: var(--color-text-black);
  width: 2rem;
  height: auto;
}

button,
button:hover {
  background-color: transparent;
  padding: 0;
}
</style>

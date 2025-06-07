<script setup lang="ts">
import IconCircle from '@/components/icons/IconCircle.vue'
defineProps<{
  status: string
}>()
</script>

<template>
  <div class="status">
    <span>{{ status }}</span>
    <IconCircle :class="status"></IconCircle>
  </div>
</template>

<style scoped lang="scss">
.status {
  display: flex;
  flex-direction: row;
  gap: 0.8rem;
  align-items: center;
  font-size: 0.9rem;
  text-transform: uppercase;

  span {
    font-weight: 300;
  }
}
</style>

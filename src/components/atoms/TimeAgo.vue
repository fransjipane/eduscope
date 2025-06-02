<template>
  <span>{{ publishedAgo }}</span>
</template>

<script setup lang="ts">
import { useTimeAgo } from '@/composables/timeAgo';
import { computed } from 'vue';

const props = defineProps<{
  time: string
}>()

const publishedAgo = computed(() => useTimeAgo(props.time ?? ''));
</script>

<style scoped></style>

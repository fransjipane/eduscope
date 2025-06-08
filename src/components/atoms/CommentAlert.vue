<script setup lang="ts"></script>

<template>
  <div class="alert" role="alert">
    <p>
      <slot></slot>
    </p>
  </div>
</template>

<style scoped lang="scss">
.alert {
  padding: 0.75rem 1.25rem;
  margin-bottom: 1rem;
  background-color: var(--highlight-background);
  color: var(--highlight-text);
}
</style>

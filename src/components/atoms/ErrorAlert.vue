<script setup lang="ts">

</script>

<template>
  <div class="alert" role="alert">
    <p>
      <slot></slot>
    </p>
  </div>
</template>


<style lang="scss" scoped>
.alert {
  padding: .75rem 1.25rem;
  margin-bottom: 1rem;
  background-color: var(--alert-background);
  color: var(--alert-text);
}
</style>

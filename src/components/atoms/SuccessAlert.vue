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
  background-color: var(--succes-background);
  color: var(--succes-text);
}
</style>

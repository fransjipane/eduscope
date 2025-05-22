<script lang="ts" setup>
import type { RouteLocationAsRelativeGeneric } from 'vue-router';

defineProps<{
  to: RouteLocationAsRelativeGeneric
}>()

</script>

<template>
  <RouterLink class="button-link" :to="to"><slot></slot></RouterLink>
</template>

<style lang="scss" scoped>
  .button-link {
    background-color: var(--color-background);
    color: var(--color-text-black);
    font-weight: 600;
    font-variant: all-petite-caps;
    padding: .8rem .7rem;
    border-radius: 50px;
    box-shadow: 0px 10px 15px 0px rgba(0,0,0,0.35);
    width: 100%;
    height: auto;
    border: 2px solid var(--color-accent);
    transition: background-color ease-in-out .3s;
    text-align: center;

    &:hover {
    background-color: var(--color-accent);
    color: var(--color-text-white);
    cursor: pointer;
    }
  }
</style>

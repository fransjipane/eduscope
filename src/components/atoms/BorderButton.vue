<template>
  <button><slot></slot></button>
</template>

<style lang="scss" scoped>
  button:not(.menu-button), .button {
    background-color: var(--color-background);
    color: var(--color-text-black);
    font-weight: 600;
    font-variant: all-petite-caps;
    padding: .8rem .7rem;
    border-radius: 50px;
    box-shadow: 0px 10px 15px 0px rgba(0,0,0,0.35);
    outline: none;
    border: 2px solid var(--color-accent);
    transition: background-color ease-in-out .3s;

    &:hover {
    background-color: var(--color-accent);
    color: var(--color-text-white);
    cursor: pointer;
    }
  }
</style>

<template>
  <span role="alert"><slot></slot></span>
</template>

<style lang="scss">
  span {
    display: block;
    color: red;
  }

  @media (min-width: 30rem) {
    span {
      display: inline-block;
    }
  }
</style>


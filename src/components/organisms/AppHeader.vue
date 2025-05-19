<script lang="ts" setup>

</script>

<template>
  <header>
    <div class="container header-container">
      <div>
        <img src="#" alt="Logo">
      </div>
      <nav>
        <ul>
          <li><a href="#">Login</a></li>
          <li><a href="#">Registreer</a></li>
        </ul>
      </nav>
    </div>
  </header>
</template>

<style lang="scss" scoped>
  header {
    border-bottom: 1px solid var(--color-accent);

    .header-container {
    display: flex;
    height: 4rem;
    align-items: center;
    justify-content: space-between;

    ul {
      display: flex;
      align-items: center;
      gap: 2rem;

      li a {
        padding: .8rem .9rem;
        text-decoration: none;
        font-size: 1.1rem;
      }
    }
  }
  }
</style>

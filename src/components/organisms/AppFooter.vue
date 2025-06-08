<template>
  <footer>
    <h2>Eduscope</h2>
    <p>&copy; Remco Minner, All rights reserved</p>
    <a href="https://www.odisee.be/campussen/technologiecampus-gent"
      >Odisee technologiecampus Gent</a
    >
  </footer>
</template>

<style lang="scss" scoped>
footer {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 2rem;
  background-color: var(--color-accent);
  text-align: center;

  h2,
  p,
  a {
    color: var(--color-text-white);
  }

  h2 {
    font-weight: 700;
  }

  p {
    margin: 1rem;
  }

  a {
    text-decoration: underline;
  }
}
</style>

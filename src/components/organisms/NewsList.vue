<template>
  <section>
    <h2>Ook interessant</h2>
    <ul v-if="newsitems.length >= 1">
      <NewsItem v-for="newsitem in newsitems" :key="newsitem.id" :newsitem="newsitem">
      </NewsItem>
    </ul>
    <span v-else>We konden niets vinden binnen dezelfde rubriek. Het spijt ons.</span>
  </section>
</template>

<script lang="ts" setup>

import NewsItem from '@/components/molecules/NewsItem.vue';
import type { Newsitem } from '@/types';

defineProps<{
  newsitems: Newsitem[],
}>()

</script>

<style lang="scss" scoped>
img {
  width: 100%;
}

span {
  color: var(--color-text-grey);
  font-weight: 300;
}

h2 {
  font-size: clamp(1.5rem, 6vw, 1.7rem);
  font-weight: 600;
  margin-bottom: 1.5rem;
  text-transform: uppercase;
}

section {
  margin: 2rem 0;
  padding: 1rem 0;
}

.article-bottom {
  margin: .5rem 0;

  h2 {
    font-size: clamp(1.2rem, 7vw, 1.4rem);
  }
}

ul {
  display: flex;
  flex-direction: column;
  flex-wrap: wrap;
  gap: 2rem;
}

@media (min-width: 40rem) {
  ul {
    display: grid;
    grid-template-columns: 1fr 1fr;
  }
}

@media (min-width: 120rem) {
  ul {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
  }
}
</style>

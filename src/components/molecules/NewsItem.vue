<script lang="ts" setup>
import { computed } from 'vue';
import { useTimeAgo } from '../../composables/timeAgo'
import IconClock from '@/components/icons/IconClock.vue';
import type { Newsitem } from '@/types';

const props = defineProps<{
  newsitem: Newsitem
}>()

const publishedAgo = computed(() => useTimeAgo(props.newsitem.updated_at));

</script>

<template>
  <li>
    <div class="content">
      <h3>{{ newsitem.title }}</h3>
      <div class="posted">
        <IconClock class="clock-icon" />
        <time :datetime="newsitem.updated_at">
          {{ publishedAgo }}
        </time>
      </div>
      <p v-ellipsis="{ length: 200, symbol: '...' }">
        {{ newsitem.sections[0].text }}
      </p>
    </div>
    <figure>
      <img
        src="https://jecrcuniversity.edu.in/wp-content/uploads/2023/02/7-THINGS-TO-MAKE-STUDENTS-LIFE-EASIER-1536x864.jpg.webp"
        :alt="newsitem.image_alt">
    </figure>
    <a class="overlay-link" href="#">
      Lees meer
    </a>
  </li>
</template>

<style lang="scss" scoped>
li {
  border: 3px solid var(--color-primary);
  display: flex;
  flex-direction: column;
  position: relative;
  background-color: var(--color-background);
  padding: 2rem;
  box-shadow: 0 0 15px 0px rgba($color: #000000, $alpha: .4);
  border-radius: var(--border-radius-card);
  transition: all ease-in-out .2s;


  h3,
  p,
  time {
    color: var(--color-text-black);
  }

  .content {
    order: 2;
    color: var(--color-text-white);
    margin-top: 2rem;

    .posted {
      margin-top: .2rem;

      time,
      .clock-icon {
        color: var(--color-text-black);
      }
    }

    h3 {
      font-size: 1.3rem;
      font-weight: 600;
      color: var(--color-accent);
    }

    p {
      margin: 1.2rem auto;
    }

    a {
      margin-top: 100%;
      color: var(--color-primary);

      &:hover {
        text-decoration: underline;
      }
    }

  }

  &:hover {
    background-color: var(--color-background-tint);
  }
}

figure,
img {
  order: 1;
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  border-radius: var(--border-radius-card);

  img {
    height: 100%;
  }
}
</style>

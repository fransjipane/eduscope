<script setup lang="ts">
import BorderLink from '@/components/atoms/BorderLink.vue';
import FillLink from '@/components/atoms/FillLink.vue';
import IconCircle from '@/components/icons/IconCircle.vue';
import type { Newsitem } from '@/types';
import TimeAgo from '../atoms/TimeAgo.vue';

defineProps<{
  drafts?: Newsitem[]
}>()


</script>

<template>
  <ul>
    <li v-for="draft in drafts" :key="draft.id">
      <div class="top">
        <h2 v-ellipsis="{ length: 50, symbol: '...' }">{{ draft.title }}</h2>
        <div class="status"><span>{{ draft.status }}</span>
          <IconCircle class="status-icon approved"></IconCircle>
        </div>
      </div>
      <div class="center">
        <p v-ellipsis="{ length: 200, symbol: '...' }">{{ draft.sections[0].text }}</p>
      </div>
      <div class="bottom">
        <div class="updated">
          Laatst bewerkt: <TimeAgo :time="draft.updated_at"></TimeAgo>
        </div>
        <div class="buttons">
          <BorderLink :to="{ name: 'edit', params: { id: draft.id } }">Bewerk</BorderLink>
          <FillLink :to="{ name: 'preview', params: { id: draft.id } }">Voorbeeld</FillLink>
        </div>
      </div>
    </li>
  </ul>
</template>

<style lang="scss" scoped>
ul {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;

  @media (min-width: 45rem) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (min-width: 110rem) {
    grid-template-columns: repeat(3, 1fr);
  }

  li {
    padding: 1rem;
    border: var(--border-red);
    border-radius: 10px;

    .top {
      display: flex;
      flex-direction: column-reverse;
      padding-bottom: .5rem;

      h2 {
        font-size: 1.3rem;
        font-weight: 600;
        color: var(--color-primary);
      }

      .status {
        display: flex;
        flex-direction: row;
        gap: .8rem;
        align-items: center;
        font-size: .9rem;
        text-transform: uppercase;

        span {
          font-weight: 300;
        }
      }

    }

    .center {
      max-width: 30rem;
      padding: 1rem 0;
      border-top: var(--border-grey-thin);
      border-bottom: var(--border-grey-thin);
      margin-bottom: 1rem;
    }

    .bottom {
      display: flex;
      flex-direction: column-reverse;

      .buttons {
        display: flex;
        gap: .5rem;

        a {
          flex: 1;
          box-shadow: none;
        }
      }

      .updated {
        margin-top: 1rem;
        font-size: .9rem;
      }
    }
  }
}
</style>

<script lang="ts" setup>
import { useQueryCache } from '@pinia/colada';
import { toRef } from 'vue';
import IconSidebar from '@/components/icons/IconSidebar.vue';


defineProps<{
  menuOpen: boolean
}>()
defineEmits(['toggle-menu'])

const queryCache = useQueryCache()
const user = toRef(queryCache.getQueryData(['user']))

</script>

<template>
  <header>
    <div class="container header-container">
      <div>
        <button
        class="menu-button"
        @click="$emit('toggle-menu')"
        aria-label="Navigatiemenu openen of sluiten"
        :aria-expanded="menuOpen"
        aria-controls="sidebar-nav"
      >
       <IconSidebar/>
      </button>
      </div>
      <div>
        <img class="logo" src="/src/assets/img/eduscope.png" alt="Eduscope Logo">
      </div>
      <div>
        <router-link class="button" v-if="!user" :to="{name: 'login'}">Login</router-link>
        <p v-if="user">Hey, {{ user }}</p>
    </div>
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
    justify-content: center;

    div {
      flex: 1;
      display: flex;

      &:nth-child(2) {
        justify-content: center;
      }

      &:nth-child(3) {
        justify-content: end;
      }
    }
    }
  }
</style>

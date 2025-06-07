<script lang="ts" setup>
import IconSidebar from '@/components/icons/IconSidebar.vue'
import { useAuth } from '@/composables/auth'
import router from '@/router'
import { watch } from 'vue'
import { useAuthStore } from '@/stores/authStore.ts'

defineProps<{
  menuOpen: boolean
}>()
defineEmits(['toggle-menu'])

const { data: user, logout, hasFetchedSession, logoutStatus } = useAuth()

watch(
  () => logoutStatus.value,
  async (status) => {
    if (status === 'success') {
      await router.push({ name: 'login' })
    }
  },
)

const handleLogout = async () => {
  logout()
  hasFetchedSession.value = false
}
</script>

<template>
  <header>
    <a class="skiplink" href="#main">Naar hoofdinhoud</a>
    <div class="container header-container">
      <div>
        <button
          class="menu-button"
          @click="$emit('toggle-menu')"
          aria-label="Navigatiemenu openen of sluiten"
          :aria-expanded="menuOpen"
          aria-controls="sidebar-nav"
        >
          <span class="visually-hidden">Menu</span>
          <IconSidebar />
        </button>
      </div>
      <div>
        <RouterLink :to="{ name: 'home' }">
          <img class="logo" src="/src/assets/img/eduscope.png" alt="Eduscope Logo" />
          <span class="visually-hidden">Home</span>
        </RouterLink>
      </div>
      <div>
        <router-link class="button" v-if="!user" :to="{ name: 'login' }">Aanmelden</router-link>
        <router-link class="button" @click="handleLogout" v-if="user" :to="{ name: 'login' }"
          >Uitloggen</router-link
        >
      </div>
    </div>
  </header>
</template>

<style lang="scss" scoped>
header {
  border-bottom: var(--border-grey-thin);
  position: sticky;
  top: 0;
  z-index: 1001;
  background-color: var(--color-background);

  .header-container {
    display: flex;
    height: 4rem;
    align-items: center;
    justify-content: center;

    a {
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: unset;

      img {
        width: auto;
        height: 2rem;
        object-fit: contain;
      }
    }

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

@media (min-width: 60rem) {
  header .menu-button {
    display: none;
  }
}
</style>

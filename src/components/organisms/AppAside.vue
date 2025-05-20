<script lang="ts" setup>
import LeftArrow from '@/components/icons/LeftArrow.vue';
import IconPen from '../icons/IconPen.vue';
import IconPlus from '../icons/IconPlus.vue';

  defineProps<{
    open: boolean,
  }>()

  defineEmits(['close'])
</script>

<template>
  <Transition name="slide-left-right">
  <aside
    v-show="open"
    class="sidebar container"
    id="sidebar-nav"
    role="navigation"
    aria-label="Hoofdnavigatie"
  >
    <nav>
      <div class="close">
        <button class="menu-button"
          @click="$emit('close')"
          aria-label="Navigatie sluiten"
        >
          <span class="visually-hidden">Sluiten</span>
          <LeftArrow/>
        </button>
      </div>
      <ul>
      <li>
        <router-link :to="{name: 'home'}" @click="$emit('close')">
          <IconPen class="nav-icon"/>
          <span>Drafts</span>
        </router-link>
      </li>
      <li>
        <router-link :to="{name: 'add'}" @click="$emit('close')">
          <IconPlus class="nav-icon"/>
          <span>Toevoegen</span>
        </router-link>
      </li>
      </ul>
    </nav>
  </aside>
  </Transition>
</template>

<style scoped lang="scss">

.sidebar {
  display: block;
  position: fixed;
  width: 100%;
  min-height: 100%;
  z-index: 1000;
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
  background-color: var(--color-background);
  padding: var(--container-padding);

  .close {
    margin-bottom: 1rem;
  }

  li {
    margin-bottom: .75rem;

    a {
      display: flex;
      align-items: center;
      padding: 1rem;
      font-weight: 600;
      border: 2px solid var(--color-primary);

      &:hover {
        background-color: var(--color-background-tint);
      }

      span {
        font-weight: inherit;
        color: var(--color-primary);
      }

      .nav-icon {
        width: 2rem;
        height: auto;
        color: var(--color-accent);
        margin-right: 1rem;
      }
    }

/*     a.active {
      border-color: var(--color-accent);
      background-color: var(--color-accent);

      span, .nav-icon {
        color: var(--color-background);
      }
    } */
  }
}

// Transition
.slide-left-right-enter-active,
.slide-left-right-leave-active {
  transition: all 0.3s ease;
  overflow: hidden;
}

.slide-left-right-enter-from {
  transform: translateX(-100%);
  opacity: 0;
}

.slide-left-right-enter-to {
  transform: translateX(0);
  opacity: 1;
}

.slide-left-right-leave-from {
  transform: translateX(0);
  opacity: 1;
}

.slide-left-right-leave-to {
  transform: translateX(-100%);
  opacity: 0;
}
</style>

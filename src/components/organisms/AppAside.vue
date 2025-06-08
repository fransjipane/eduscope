<script lang="ts" setup>
import LeftArrow from '@/components/icons/LeftArrow.vue'
import IconPen from '../icons/IconPen.vue'
import IconPlus from '../icons/IconPlus.vue'
import { useAuthStore } from '@/stores/authStore.ts'
import { storeToRefs } from 'pinia'
import TagIcon from '@/components/icons/TagIcon.vue'
import WriterIcon from '@/components/icons/WriterIcon.vue'
import LetterIcon from '@/components/icons/LetterIcon.vue'

defineProps<{
  open: boolean
}>()

defineEmits(['close'])

const { isAdmin } = storeToRefs(useAuthStore())
</script>

<template>
  <Transition name="slide-left-right">
    <aside v-show="open" class="sidebar" id="sidebar-nav" aria-label="Hoofdnavigatie">
      <nav>
        <div class="close">
          <button class="menu-button" @click="$emit('close')" aria-label="Navigatie sluiten">
            <span class="visually-hidden">Sluiten</span>
            <LeftArrow />
          </button>
        </div>
        <h2>beheer</h2>
        <ul>
          <li>
            <router-link :to="{ name: 'home' }" @click="$emit('close')">
              <IconPen class="nav-icon" />
              <span>Concepten</span>
            </router-link>
          </li>
          <li>
            <router-link :to="{ name: 'add' }" @click="$emit('close')">
              <IconPlus class="nav-icon" />
              <span>Nieuw concept</span>
            </router-link>
          </li>
          <li v-if="isAdmin">
            <router-link :to="{ name: 'categories' }" @click="$emit('close')">
              <TagIcon class="nav-icon" />
              <span>Rubrieken</span>
            </router-link>
          </li>
          <li v-if="isAdmin">
            <router-link :to="{ name: 'writers' }" @click="$emit('close')">
              <WriterIcon class="nav-icon" />
              <span>Redacteurs</span>
            </router-link>
          </li>
          <li v-if="isAdmin">
            <router-link :to="{ name: 'newsletters' }" @click="$emit('close')">
              <LetterIcon class="nav-icon" />
              <span>Nieuwsbrieven</span>
            </router-link>
          </li>
        </ul>
      </nav>
    </aside>
  </Transition>
  <Transition name="fade">
    <span v-if="open" @click="$emit('close')" class="backdrop"></span>
  </Transition>
</template>

<style scoped lang="scss">
.sidebar {
  display: block;
  position: fixed;
  width: 80%;
  min-height: 100%;
  z-index: 1000;
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
  background-color: var(--color-background);
  padding: var(--container-padding);
  border-right: var(--border-grey-thin);

  h2 {
    color: var(--color-text-black);
    text-transform: uppercase;
    font-weight: 600;
    padding-bottom: 0.5rem;
    margin-bottom: 0.5rem;
  }

  .close {
    margin-bottom: 1rem;
  }

  li {
    margin-bottom: 0.75rem;

    a {
      display: flex;
      align-items: center;
      padding: 0.75rem 1rem;
      font-weight: 600;
      border: 2px solid var(--color-primary);

      &.router-link-active:not(.button) {
        border-color: var(--color-accent);
        background-color: var(--color-accent);

        span,
        .nav-icon {
          color: var(--color-background);
        }

        &:hover {
          background-color: var(--color-accent-focus);
        }
      }

      &:hover {
        background-color: var(--color-background-tint);
      }

      span {
        font-weight: inherit;
        color: var(--color-primary);
      }

      .nav-icon {
        width: 1.8rem;
        height: auto;
        color: var(--color-accent);
        margin-right: 1rem;
      }
    }
  }
}

@media (min-width: 60rem) {
  .sidebar {
    display: block !important;
    position: static;
    width: 100%;
    padding-top: 0;

    .close {
      display: none;
    }
  }

  .backdrop {
    display: none;
  }
}

.backdrop {
  content: '';
  position: fixed;
  top: 0;
  height: 100vh;
  width: 100vw;
  background: #000000;
  opacity: 0.4;
}

// Transition
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.fade-enter-to,
.fade-leave-from {
  opacity: 0.4;
}

.slide-left-right-enter-active,
.slide-left-right-leave-active {
  transition: all 0.3s ease;
  overflow: hidden;
}

.slide-left-right-enter-from,
.slide-left-right-leave-to {
  transform: translateX(-100%);
  opacity: 0;
}

.slide-left-right-enter-to,
.slide-left-right-leave-from {
  transform: translateX(0);
  opacity: 1;
}
</style>

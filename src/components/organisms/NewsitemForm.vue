<script setup lang="ts">
import { ref, computed } from 'vue'
import FormField from '../molecules/FormField.vue'
import SectionField from '../molecules/SectionField.vue'
import { allowedExtensions } from '@/types'


const title = ref('')
const sections = ref<string[]>([''])
const img = ref()
const imgAlt = ref('')
const newsItem = computed(() => {
  return {
    title: title.value,
    sections: sections.value,
    img: img.value,
    img_alt: imgAlt.value,
  }
})
const submitted = ref(false)
const addedSecton = ref(false)

const titleError = computed(() => {
  if (!submitted.value) return ''
  if (!newsItem.value.title) return 'Titel is verplicht en werd niet ingevuld.'
  return ''
})

const sectionError = computed(() => {
  if (!submitted.value && !addedSecton.value) return ''
  if (!newsItem.value.sections[0]) return 'Je moet minstens 1 sectie schrijven.'
  return ''
})

const imgError = computed(() => {
  if (!submitted.value) return ''
  if (!newsItem.value.img) return 'Voorzie een afbeelding'
  if (!allowedExtensions.some(ext => img.value.toLowerCase().endsWith(ext))) return 'Ongeldige afbeeldingsindeling. Toegestane formaten: jpg, jpeg, png, gif, webp.'
  return ''
})

const imgAltError = computed(() => {
  if (!submitted.value) return ''
  if (!newsItem.value.img_alt) return 'Voorzie een tekst die de afbeelding omschrijft.'
  if (!newsItem.value.img_alt) return 'Voorzie een tekst die de afbeelding omschrijft.'
  return ''
})

const removeSection = (i: number) => {
  if (sections.value.length !== 1) sections.value.splice(i, 1)
}

const addSection = (i: number) => {
  addedSecton.value = true
  if (sections.value[i]) sections.value.push('')
}

const saveNewsItem = () => {
  submitted.value = true
}

</script>

<template>
  <form @submit.prevent="saveNewsItem" novalidate>
    <h1>Nieuw artikel</h1>
    <!-- <ErrorAlert v-if="serverError">{{ serverError }}</ErrorAlert> -->
    <FormField id="title" v-model="title" type="text" :required="true" label="Titel" :error="titleError"></FormField>
    <div class="section" v-for="(section, index) in sections" :key="index">
      <SectionField id="section" v-model="sections[index]" :required="false" :label="`Sectie ${index + 1}`"
        :error="sectionError" />
      <div class="buttons">
        <button type="button" @click="addSection(index)">Sectie toevoegen</button>
        <button type="button" @click="removeSection(index)">Sectie verwijderen</button>
      </div>
    </div>
    <FormField id="img" v-model="img" :required="true" type="file" label="Afbeelding" :error="imgError"></FormField>
    <FormField id="img_alt" v-model="imgAlt" :required="true" type="text" label="Alternatieve tekst afbeelding"
      :error="imgAltError"></FormField>

    <button type="submit" @click="saveNewsItem">Opslaan</button>
  </form>
</template>

<style lang="scss" scoped>
.section {
  margin-bottom: 1rem;

  .buttons {
    display: flex;
    gap: .3rem;

    button {
      flex: 1;
      background-color: var(--color-background);
      color: var(--color-text--black);
      box-shadow: unset;

      &:first-child {
        border: var(--border-blue);

        &:hover {
          background-color: var(--color-primary);
        }
      }

      &:nth-child(2) {
        border: var(--border-red);

        &:hover {
          background-color: var(--color-accent);
        }
      }

      &:hover {
        cursor: pointer;
        color: var(--color-text-white);
      }
    }
  }
}


button[type="submit"] {
  width: 100%;
}
</style>

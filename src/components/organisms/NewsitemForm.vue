<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import FormField from '../molecules/FormField.vue'
import SectionField from '../molecules/SectionField.vue'
import {
  allowedExtensions,
  type Link,
  type Newsitem,
  type NewsitemInput,
  type Section,
} from '@/types'
import LinkField from '../molecules/LinkField.vue'
import { useDraft, useEditDraft } from '@/mutations/newsitem'
import ErrorAlert from '../atoms/ErrorAlert.vue'
import FileField from '../molecules/FileField.vue'
import { useCategories } from '@/queries/categories'
import ErrorLabel from '../atoms/ErrorLabel.vue'
import CommentAlert from '@/components/atoms/CommentAlert.vue'
import SuccessAlert from '@/components/atoms/SuccessAlert.vue'

const props = defineProps<{
  editNewsitem?: Newsitem
}>()

const { data: categories } = useCategories()

const submitted = ref(false)
const addedSection = ref(false)
const addedLink = ref(false)

const id = ref(0)
const title = ref('')
const selectedCategoryId = ref<number>(0)
const sections = ref<string[]>([''])
const links = ref<Link[]>([
  {
    url: '',
    text: '',
  },
])
const img = ref<File>()
const imgAlt = ref('')
const newsItem = computed<NewsitemInput>(() => {
  const mappedSections: Section[] = sections.value.map((section, index) => ({
    order: index + 1,
    text: section,
  }))

  return {
    id: id.value,
    title: title.value,
    category_id: selectedCategoryId.value,
    sections: mappedSections,
    links: links.value,
    image_url: img.value,
    image_alt: imgAlt.value,
  }
})

watch(
  () => props.editNewsitem,
  (newNewsitem) => {
    id.value = 0
    title.value = ''
    selectedCategoryId.value = 0
    sections.value = ['']
    links.value = [{ url: '', text: '' }]
    img.value = undefined
    imgAlt.value = ''
    submitted.value = false
    addedSection.value = false
    addedLink.value = false

    if (newNewsitem) {
      id.value = newNewsitem.id
      title.value = newNewsitem.title
      selectedCategoryId.value = newNewsitem.category?.id ?? 0
      sections.value = newNewsitem.sections.map((s) => s.text)
      links.value = newNewsitem.links ?? [{ url: '', text: '' }]
      imgAlt.value = newNewsitem.image_alt ?? ''
    }
  },
  { immediate: true },
)

const titleError = computed(() => {
  if (!submitted.value) return ''
  if (!newsItem.value.title) return 'Titel is verplicht en werd niet ingevuld.'
  return ''
})

const categoryError = computed(() => {
  if (!submitted.value) return ''
  if (!selectedCategoryId.value) return 'Selecteer een categorie'
  return ''
})

const sectionError = computed(() => {
  if (!submitted.value && !addedSection.value) return ''
  if (!newsItem.value.sections[0].text) return 'Je moet minstens 1 sectie schrijven.'
  return ''
})

const isValidUrl = (url: string): boolean => {
  return url.startsWith('http://') || url.startsWith('https://')
}

const linkError = computed(() => {
  if (!submitted.value && !addedLink.value) return ''

  const link = newsItem.value.links[0]

  if (!link?.url && !link?.text) {
    return 'Voeg minstens één link toe met een URL en weer te geven tekst.'
  }

  if (!link.url) {
    return 'De URL ontbreekt. Bijvoorbeeld: https://voorbeeld.com'
  }

  if (!isValidUrl(link.url)) {
    return 'De URL moet beginnen met "http://" of "https://".'
  }

  if (!link.text) {
    return 'Geef een weer te geven tekst bij de link.'
  }

  return ''
})

const imgError = computed(() => {
  if (!submitted.value) return ''
  if (props.editNewsitem) return ''

  if (!img.value) return 'Voorzie een afbeelding'

  const fileName = img.value.name.toLowerCase()
  if (!allowedExtensions.some((ext) => fileName.endsWith(ext))) {
    return 'Ongeldige afbeeldingsindeling. Toegestane formaten: jpg, jpeg, png, gif, webp.'
  }

  return ''
})

const imgAltError = computed(() => {
  if (!submitted.value) return ''
  if (!newsItem.value.image_alt) return 'Voorzie een tekst die de afbeelding omschrijft.'
  if (!newsItem.value.image_alt) return 'Voorzie een tekst die de afbeelding omschrijft.'
  return ''
})

const removeSection = (i: number) => {
  if (sections.value.length !== 1) sections.value.splice(i, 1)
}

const addSection = (i: number) => {
  addedSection.value = true
  if (sections.value[i]) sections.value.push('')
}

const removeLink = (i: number) => {
  if (links.value.length !== 1) links.value.splice(i, 1)
}

const addLink = (i: number) => {
  addedLink.value = true
  if (links.value[i].url && links.value[i].text && !linkError.value)
    links.value.push({
      text: '',
      url: '',
    })
}

const {
  mutate: addDraft,
  serverError: addServerError,
  successMessage: addSuccessMessage,
  isLoading: addLoading,
} = useDraft()
const {
  mutate: editDraft,
  serverError: editServerError,
  successMessage: editSuccessMessage,
  isLoading: editLoading,
} = useEditDraft()

const saveNewsItem = () => {
  submitted.value = true
  if (
    !titleError.value &&
    !sectionError.value &&
    !imgError.value &&
    !imgAltError.value &&
    !linkError.value
  ) {
    if (props.editNewsitem?.id) {
      editDraft(newsItem.value)
    } else {
      addDraft(newsItem.value)
    }
  }
}
</script>

<template>
  <form @submit.prevent="saveNewsItem" novalidate>
    <h1>{{ editNewsitem ? 'Bewerk artikel' : 'Nieuw artikel' }}</h1>
    <CommentAlert v-if="editNewsitem?.admin_comment"
      >Opmerking: {{ editNewsitem?.admin_comment }}</CommentAlert
    >
    <ErrorAlert v-else-if="editServerError">{{ editServerError }}</ErrorAlert>
    <ErrorAlert v-if="addServerError">{{ addServerError }}</ErrorAlert>
    <SuccessAlert v-else-if="editSuccessMessage">{{ editSuccessMessage }}</SuccessAlert>
    <SuccessAlert v-if="addSuccessMessage">{{ addSuccessMessage }}</SuccessAlert>
    <FormField
      :autofocus="true"
      id="title"
      v-model="title"
      type="text"
      :required="true"
      label="Titel"
      :error="titleError"
    >
    </FormField>

    <div class="input">
      <label for="category">
        <span class="field-label">Rubriek</span>
        <ErrorLabel class="field-error">{{ categoryError }}</ErrorLabel>
      </label>
      <select id="category" v-model="selectedCategoryId">
        <option disabled value="0">-- Selecteer een rubriek --</option>
        <option v-for="cat in categories" :key="cat.id" :value="cat.id">
          {{ cat.title }}
        </option>
      </select>
    </div>

    <div class="section" v-for="(section, index) in sections" :key="index">
      <SectionField
        id="section"
        v-model="sections[index]"
        :required="true"
        :label="`Sectie ${index + 1}`"
        :error="sectionError"
      />
      <div class="buttons">
        <button :disabled="!!sectionError" type="button" @click="addSection(index)">
          Sectie toevoegen
        </button>
        <button :disabled="!!sectionError" type="button" @click="removeSection(index)">
          Sectie verwijderen
        </button>
      </div>
    </div>

    <FileField
      id="img"
      v-model="img"
      :required="true"
      type="file"
      label="Afbeelding"
      :error="imgError"
    ></FileField>

    <FormField
      id="img_alt"
      v-model="imgAlt"
      :required="true"
      type="text"
      label="Alternatieve tekst afbeelding"
      :error="imgAltError"
    ></FormField>

    <div class="link" v-for="(link, index) in links" :key="index">
      <LinkField
        v-model="links[index]"
        :label="`Link ${index + 1}`"
        :id="`link ${index + 1}`"
        :required="true"
        :error="linkError"
      />
      <div class="buttons">
        <button :disabled="!!linkError" type="button" @click="addLink(index)">
          Link toevoegen
        </button>
        <button :disabled="!!linkError" type="button" @click="removeLink(index)">
          Link verwijderen
        </button>
      </div>
    </div>
    <button :disabled="addLoading || editLoading" type="submit">
      {{ addLoading || editLoading ? 'Even geduld...' : 'Opslaan' }}
    </button>
  </form>
</template>

<style lang="scss" scoped>
.section {
  margin-bottom: 1rem;
}

.buttons {
  display: flex;
  gap: 0.3rem;

  button {
    flex: 1;
    background-color: var(--color-background);
    color: var(--color-text--black);
    box-shadow: unset;

    &:disabled {
      opacity: 0.5;
      text-decoration: line-through;
    }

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

button[type='submit'] {
  width: 100%;
  margin: 1.2rem 0;
}
</style>

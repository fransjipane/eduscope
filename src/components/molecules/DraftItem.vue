<script lang="ts" setup>
import type { Newsitem, Status } from '@/types'
import FillLink from '@/components/atoms/FillLink.vue'
import AppStatus from '@/components/atoms/AppStatus.vue'
import BorderLink from '@/components/atoms/BorderLink.vue'
import TimeAgo from '@/components/atoms/TimeAgo.vue'
import { useAuthStore } from '@/stores/authStore.ts'
import { computed, ref } from 'vue'
import SectionField from '@/components/molecules/SectionField.vue'
import { useUpdateStatus } from '@/mutations/newsitem.ts'
import ErrorAlert from '@/components/atoms/ErrorAlert.vue'
import SuccessAlert from '@/components/atoms/SuccessAlert.vue'
import ErrorLabel from '@/components/atoms/ErrorLabel.vue'

const props = defineProps<{
  draft: Newsitem
}>()

const { isAdmin } = useAuthStore()
const { mutate: updateStatus, serverError, succesMessage } = useUpdateStatus()

const comment = ref('')
const status = ref<Status>(props.draft.status)
const allowedStatus: Status[] = ['DRAFT', 'READY', 'DECLINED']

const statusError = computed(() => {
  if (!status.value || !allowedStatus.includes(status.value)) return 'Selecteer een geldige status'
  return ''
})

const handleUpdate = () => {
  if (statusError.value) return
  updateStatus({ id: props.draft.id, status: status.value, admin_comment: comment.value })
}
</script>

<template>
  <li>
    <div class="top">
      <h2 v-ellipsis="{ length: 50, symbol: '...' }">{{ draft.title }}</h2>
      <AppStatus :status="draft.status" />
    </div>
    <div class="center">
      <p v-ellipsis="{ length: 200, symbol: '...' }">{{ draft.sections[0].text }}</p>
    </div>
    <div class="bottom">
      <div class="updated">Laatst bewerkt: <TimeAgo :time="draft.updated_at"></TimeAgo></div>
      <div class="buttons">
        <BorderLink :to="{ name: 'edit', params: { id: draft.id } }">Bewerk</BorderLink>
        <FillLink :to="{ name: 'preview', params: { id: draft.id } }">Voorbeeld</FillLink>
      </div>
    </div>
    <form @submit.prevent="handleUpdate" v-if="isAdmin" novalidate>
      <ErrorAlert v-if="serverError.id === draft.id">{{ serverError.message }}</ErrorAlert>
      <SuccessAlert v-if="succesMessage.id === draft.id">{{ succesMessage.message }}</SuccessAlert>
      <div class="status-field">
        <label for="status">
          <span class="field-label">Status</span>
          <ErrorLabel class="field-error" v-if="statusError">{{ statusError }}</ErrorLabel>
        </label>
        <select id="status" v-model="status">
          <option value="DRAFT">Concept</option>
          <option value="READY">Goedgekeurd</option>
          <option value="DECLINED">Geweigerd</option>
        </select>
      </div>
      <SectionField
        v-model="comment"
        id="comment"
        label="Opmerking"
        :error="''"
        :required="false"
      />
      <button type="submit">Opslaan</button>
    </form>
  </li>
</template>

<style lang="scss" scoped>
li {
  padding: 1rem;
  border: var(--border-red);
  border-radius: 10px;

  .top {
    display: flex;
    flex-direction: column-reverse;
    padding-bottom: 0.5rem;

    h2 {
      font-size: 1.3rem;
      font-weight: 600;
      color: var(--color-primary);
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
      gap: 0.5rem;

      a {
        flex: 1;
        box-shadow: none;
      }
    }

    .updated {
      margin-top: 1rem;
      font-size: 0.9rem;
    }
  }
}

form {
  margin-top: 1rem;
}

.status-field {
  margin-bottom: 1.5rem;

  label {
    display: block;
    margin-bottom: 0.5rem;

    span {
      display: block;
    }
  }

  select {
    width: 100%;
    padding: 0.8rem 1rem;
    background: linear-gradient(white, white);
    color: #374151;
    font-size: 1rem;
    font-weight: 500;
    cursor: pointer;

    option {
      padding: 0.75rem;
      background-color: #ffffff;
      color: #374151;
      font-weight: 500;
    }
  }
}
</style>

<script setup>
import { t } from '../language.js'
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { form, zones, addIncident } from '../outboundState.js'

const router = useRouter()
const message = ref('')

function add() {
  if (!zones.includes(form.zone) || !form.title || !form.next) {
    message.value = 'invalid'
    return
  }
  addIncident()
  router.push({ name: 'list' })
}
</script>

<template>
<section class="panel" aria-labelledby="new-heading">
  <h2 id="new-heading">{{ t('create') }}</h2>
  <form @submit.prevent="add">
    <label>{{ t('zone') }}
      <select v-model="form.zone" required>
        <option value="" disabled>{{ t('chooseZone') }}</option>
        <option v-for="zone in zones" :key="zone">{{ zone }}</option>
      </select>
    </label>
    <label>{{ t('what') }}
      <input v-model.trim="form.title" required maxlength="100" :placeholder="t('whatExample')">
    </label>
    <label>{{ t('nextQuestion') }}
      <textarea v-model.trim="form.next" required maxlength="300" rows="4" :placeholder="t('nextExample')"></textarea>
    </label>
    <p v-if="message" role="status">{{ t(message) }}</p>
    <button class="primary" type="submit">{{ t('save') }}</button>
  </form>
</section>
</template>

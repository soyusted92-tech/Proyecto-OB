<script setup>
import { t } from '../language.js'
import { ref } from 'vue'
import { summary } from '../outboundState.js'

const message = ref('')
const summaryField = ref(null)

async function copySummary() {
  try {
    await navigator.clipboard.writeText(summary.value)
    message.value = 'copied'
  } catch {
    summaryField.value?.focus()
    summaryField.value?.select()
    message.value = 'copyFallback'
  }
}
</script>

<template>
<section class="panel" aria-labelledby="summary-heading">
  <h2 id="summary-heading">{{ t('summaryTitle') }}</h2>
  <label>{{ t('summaryText') }}
    <textarea ref="summaryField" :value="summary" readonly rows="9"></textarea>
  </label>
  <button class="primary" @click="copySummary">{{ t('copy') }}</button>
  <p v-if="message" role="status">{{ t(message) }}</p>
</section>
</template>

<script setup>
import { ref } from 'vue'
import { useOutboundStore } from '../stores/outbound.js'
const store = useOutboundStore()
const message = ref('')
const summaryField = ref(null)
async function copySummary() {
  try { await navigator.clipboard.writeText(store.summary); message.value = 'Resumen copiado.' }
  catch { summaryField.value?.focus(); summaryField.value?.select(); message.value = 'El texto está seleccionado. Pulsa Ctrl+C para copiarlo.' }
}
</script>
<template>
<section class="panel" aria-labelledby="summary-heading">
  <h2 id="summary-heading">Resumen de turno</h2>
  <label>Texto para entregar al siguiente turno<textarea ref="summaryField" :value="store.summary" readonly rows="9"></textarea></label>
  <button class="primary" @click="copySummary">Copiar resumen</button>
  <p v-if="message" role="status">{{ message }}</p>
</section>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useOutboundStore, zones } from '../stores/outbound.js'
const router = useRouter()
const store = useOutboundStore()
const message = ref('')
function add() {
  if (!zones.includes(store.form.zone) || !store.form.title || !store.form.next) { message.value = 'Selecciona una zona y completa todos los campos.'; return }
  store.addIncident()
  router.push({ name: 'list' })
}
</script>
<template>
<section class="panel" aria-labelledby="new-heading">
  <h2 id="new-heading">Nueva incidencia</h2>
  <form @submit.prevent="add">
    <label>Zona
      <select v-model="store.form.zone" required><option value="" disabled>Selecciona una zona</option><option v-for="zone in zones" :key="zone">{{ zone }}</option></select>
    </label>
    <label>¿Qué ha pasado?<input v-model.trim="store.form.title" required maxlength="100"></label>
    <label>¿Qué queda por hacer?<textarea v-model.trim="store.form.next" required maxlength="300" rows="4"></textarea></label>
    <p v-if="message" role="status">{{ message }}</p>
    <button class="primary" type="submit">Guardar incidencia</button>
  </form>
</section>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { form, zones, addIncident } from '../outboundState.js'

const router = useRouter()
const message = ref('')

function add() {
  if (!zones.includes(form.zone) || !form.title || !form.next) {
    message.value = 'Selecciona una zona y describe qué ha pasado y qué queda por hacer.'
    return
  }
  addIncident()
  router.push({ name: 'list' })
}
</script>

<template>
<section class="panel" aria-labelledby="new-heading">
  <h2 id="new-heading">Nueva incidencia</h2>
  <form @submit.prevent="add">
    <label>Zona
      <select v-model="form.zone" required>
        <option value="" disabled>Selecciona una zona</option>
        <option v-for="zone in zones" :key="zone">{{ zone }}</option>
      </select>
    </label>
    <label>¿Qué ha pasado?
      <input v-model.trim="form.title" required maxlength="100" placeholder="Ej. Se agotaron las cajas medianas">
    </label>
    <label>¿Qué queda por hacer?
      <textarea v-model.trim="form.next" required maxlength="300" rows="4" placeholder="Ej. Pedir reposición antes de iniciar la preparación"></textarea>
    </label>
    <p v-if="message" role="status">{{ message }}</p>
    <button class="primary" type="submit">Guardar incidencia</button>
  </form>
</section>
</template>

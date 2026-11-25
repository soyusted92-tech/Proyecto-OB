<script setup>
import { useRouter } from 'vue-router'
import IncidentCard from '../components/IncidentCard.vue'
import { filter, filters, visible, toggleResolved, removeResolved } from '../outboundState.js'

const router = useRouter()
</script>

<template>
<section aria-labelledby="list-heading">
  <div class="section-header">
    <h2 id="list-heading">Incidencias del turno</h2>
    <button class="primary" @click="router.push({ name: 'new' })">+ Nueva incidencia</button>
  </div>
  <div class="filters" aria-label="Filtrar por estado" role="group">
    <button v-for="option in filters" :key="option" :aria-pressed="filter === option" @click="filter = option">{{ option }}</button>
  </div>
  <div v-if="visible.length" class="cards">
    <IncidentCard v-for="item in visible" :key="item.id" :item="item"
      @toggle="toggleResolved(item.id)" @remove="removeResolved(item.id)" />
  </div>
  <p v-else class="panel">No hay incidencias con este estado.</p>
</section>
</template>

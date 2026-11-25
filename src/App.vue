<script setup>
import { RouterLink, RouterView } from 'vue-router'
import OutboundHeader from './components/OutboundHeader.vue'
import { storageError, shiftsStorageError } from './outboundState.js'

const tabs = [
  { name: 'list', label: 'Incidencias' },
  { name: 'new', label: 'Registrar' },
  { name: 'summary', label: 'Resumen' },
]
</script>

<template>
<OutboundHeader />
<main>
  <nav aria-label="Vistas de Cambio de turno">
    <RouterLink v-for="tab in tabs" :key="tab.name" :to="{ name: tab.name }">{{ tab.label }}</RouterLink>
  </nav>
  <p class="notice" role="status" v-if="storageError || shiftsStorageError">El navegador no permite guardar los cambios. Se conservarán mientras esta página siga abierta.</p>
  <RouterView />
</main>
</template>

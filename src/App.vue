<script setup>
import { t } from './language.js'
import { RouterLink, RouterView } from 'vue-router'
import OutboundHeader from './components/OutboundHeader.vue'
import { onMounted } from 'vue'
import { useOutboundStore } from './stores/outbound.js'

const store = useOutboundStore()
onMounted(() => store.initialize())

const tabs = [
  { name: 'list' },
  { name: 'new' },
  { name: 'summary' },
]
</script>

<template>
<OutboundHeader />
<main>
  <nav :aria-label="t('views')">
    <RouterLink v-for="tab in tabs" :key="tab.name" :to="{ name: tab.name }">{{ t(tab.name) }}</RouterLink>
  </nav>
  <p class="notice" role="status" v-if="store.storageError || store.shiftsStorageError">{{ t('storage') }}</p>
  <p class="notice" role="status" v-if="store.apiError">No se pudo cargar la API; se muestran datos de ejemplo.</p>
  <RouterView />
</main>
</template>

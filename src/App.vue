<script setup>
import { t } from './language.js'
import { RouterLink, RouterView } from 'vue-router'
import OutboundHeader from './components/OutboundHeader.vue'
import { storageError, shiftsStorageError } from './outboundState.js'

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
  <p class="notice" role="status" v-if="storageError || shiftsStorageError">{{ t('storage') }}</p>
  <RouterView />
</main>
</template>

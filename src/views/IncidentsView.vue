<script setup>
import { t } from '../language.js'
import { useRouter } from 'vue-router'
import IncidentCard from '../components/IncidentCard.vue'
import { filter, filters, visible, toggleResolved, removeResolved } from '../outboundState.js'

const router = useRouter()
</script>

<template>
<section aria-labelledby="list-heading">
  <div class="section-header">
    <h2 id="list-heading">{{ t('tasks') }}</h2>
    <button class="primary" @click="router.push({ name: 'new' })">+ {{ t('create') }}</button>
  </div>
  <div class="filters" :aria-label="t('filter')" role="group">
    <button v-for="option in filters" :key="option" :aria-pressed="filter === option" @click="filter = option">{{ t(option) }}</button>
  </div>
  <div v-if="visible.length" class="cards">
    <IncidentCard v-for="item in visible" :key="item.id" :item="item"
      @toggle="toggleResolved(item.id)" @remove="removeResolved(item.id)" />
  </div>
  <p v-else class="panel">{{ t('empty') }}</p>
</section>
</template>

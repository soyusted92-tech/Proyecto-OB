<script setup>
import { t } from '../language.js'
defineProps({ item: { type: Object, required: true } })
defineEmits(['toggle', 'remove'])
</script>

<template>
<article>
  <div class="card-header">
    <span class="zone">{{ item.zone }}</span>
    <div class="card-actions">
      <span class="status" :class="{ done: item.done }">{{ item.done ? t('done') : t('pending') }}</span>
      <button v-if="item.done" class="delete-incident" type="button"
        :aria-label="t('remove') + ': ' + item.title" @click="$emit('remove')">×</button>
    </div>
  </div>
  <h3>{{ item.title }}</h3>
  <p class="next"><strong>{{ t('next') }}</strong>{{ item.next }}</p>
  <button class="secondary" @click="$emit('toggle')">{{ item.done ? t('reopen') : t('resolve') }}</button>
</article>
</template>

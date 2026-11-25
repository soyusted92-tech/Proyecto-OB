<script setup>
defineProps({ item: { type: Object, required: true } })
defineEmits(['toggle', 'remove'])
</script>

<template>
<article>
  <div class="card-header">
    <span class="zone">{{ item.zone }}</span>
    <div class="card-actions">
      <span class="status" :class="{ done: item.done }">{{ item.done ? 'Resuelta' : 'Pendiente' }}</span>
      <button v-if="item.done" class="delete-incident" type="button"
        :aria-label="'Borrar incidencia: ' + item.title" @click="$emit('remove')">×</button>
    </div>
  </div>
  <h3>{{ item.title }}</h3>
  <p class="next"><strong>Siguiente paso</strong>{{ item.next }}</p>
  <button class="secondary" @click="$emit('toggle')">{{ item.done ? 'Reabrir' : 'Marcar como resuelta' }}</button>
</article>
</template>

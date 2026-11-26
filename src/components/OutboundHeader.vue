<script setup>
import { language, t } from '../language.js'
import { computed, onUnmounted, ref } from 'vue'
import { handover, shifts, pending, resolved } from '../outboundState.js'

const now = ref(new Date())
const clock = window.setInterval(() => { now.value = new Date() }, 30_000)
onUnmounted(() => window.clearInterval(clock))

const date = computed(() => new Intl.DateTimeFormat(
  language.value === 'en' ? 'en-GB' : 'es-ES',
  { dateStyle: 'long' },
).format(now.value))
</script>

<template>
<header class="topbar">
  <div class="topbar-inner">
    <div class="brand"><img class="mark" src="../../amazon-logo.jpg" alt="Amazon" width="36" height="36"> {{ t('handover') }}</div>
    <div class="topbar-tools">
      <time>{{ date }}</time>
      <label class="language-picker">{{ t('language') }}
        <select v-model="language">
          <option value="es" lang="es">Español</option>
          <option value="en" lang="en">English</option>
        </select>
      </label>
    </div>
  </div>
</header>
<section class="hero">
  <div>
    <p class="eyebrow">Amazon SVQ1 Outbound</p>
    <h1>{{ t('handover') }}</h1>
    <p>{{ t('intro') }}</p>
  </div>
  <div class="hero-sidebar">
    <div class="shift-selectors">
      <label>{{ t('outgoing') }}
        <select v-model="handover.outgoing">
          <option value="">{{ t('chooseShift') }}</option>
          <option v-for="shift in shifts" :key="shift" :value="shift">{{ t(shift) }}</option>
        </select>
      </label>
      <label>{{ t('incoming') }}
        <select v-model="handover.incoming">
          <option value="">{{ t('chooseShift') }}</option>
          <option v-for="shift in shifts" :key="shift" :value="shift">{{ t(shift) }}</option>
        </select>
      </label>
    </div>
    <dl class="stats">
      <div><dt>{{ t('Pendientes') }}</dt><dd>{{ pending.length }}</dd></div>
      <div><dt>{{ t('Resueltas') }}</dt><dd>{{ resolved.length }}</dd></div>
    </dl>
  </div>
</section>
</template>

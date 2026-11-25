<script setup>
import { handover, shifts, pending, resolved } from '../outboundState.js'
</script>

<template>
<header class="topbar">
  <div class="topbar-inner">
    <div class="brand"><img class="mark" src="../../amazon-logo.jpg" alt="Amazon" width="36" height="36"> Cambio de turno</div>
    <span class="demo">Demo con datos ficticios</span>
  </div>
</header>
<section class="hero">
  <div>
    <p class="eyebrow">Amazon SVQ1 Outbound</p>
    <h1>Cambio de turno</h1>
    <p>Deja claro qué pasó y qué tiene que hacer el próximo turno.</p>
  </div>
  <div class="hero-sidebar">
    <div class="shift-selectors">
      <label>Turno saliente
        <select v-model="handover.outgoing">
          <option value="">Selecciona un turno</option>
          <option v-for="shift in shifts" :key="shift">{{ shift }}</option>
        </select>
      </label>
      <label>Turno entrante
        <select v-model="handover.incoming">
          <option value="">Selecciona un turno</option>
          <option v-for="shift in shifts" :key="shift">{{ shift }}</option>
        </select>
      </label>
    </div>
    <dl class="stats">
      <div><dt>Pendientes</dt><dd>{{ pending.length }}</dd></div>
      <div><dt>Resueltas</dt><dd>{{ resolved.length }}</dd></div>
    </dl>
  </div>
</section>
</template>

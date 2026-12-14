<script setup lang="ts">
import { skills } from '~/data/profile'
</script>
<template>
  <section id="skills" class="border-y border-line bg-bg2 py-[52px] md:py-[72px]">
    <div class="container-x">
      <h2 class="mb-7 text-[clamp(26px,4vw,36px)] font-bold tracking-tight">Skills</h2>
      <div class="grid grid-cols-2 gap-6 md:grid-cols-4">
        <div v-for="g in skills" :key="g.group"><h3 class="mb-3 text-sm uppercase tracking-[.8px] text-mute">{{ g.group }}</h3><UiChips :items="g.items" /></div>
      </div>
      <p class="mt-8 text-sm text-mute">Learning: AWS and blockchain. Languages: English, Bengali. Web Apps Development on PHP, SEIP Project, BITM Chittagong (2016).</p>
    </div>
  </section>
</template>

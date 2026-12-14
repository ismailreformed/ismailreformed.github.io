<script setup lang="ts">
import { projects } from '~/data/profile'
</script>
<template>
  <section id="projects" class="py-[52px] md:py-[72px]">
    <div class="container-x">
      <h2 class="mb-7 text-[clamp(26px,4vw,36px)] font-bold tracking-tight">Selected projects</h2>
      <div class="grid gap-[18px] md:grid-cols-3">
        <article v-for="p in projects" :key="p.name" class="flex flex-col gap-2.5 rounded-2xl border p-[22px]"
                 :class="p.featured ? 'border-[#34428a] bg-gradient-to-br from-[#17224a] to-[#1c1a46] md:col-span-3' : 'border-line bg-card'">
          <span class="text-xs font-bold uppercase tracking-[.8px] text-accent">{{ p.tag }}</span>
          <h3 class="text-[19px] font-semibold">{{ p.name }}</h3>
          <p class="flex-1 text-[15px] text-soft">{{ p.text }}</p>
          <UiChips :items="p.stack" />
        </article>
      </div>
    </div>
  </section>
</template>

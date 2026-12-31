<script setup lang="ts">
import { jobs } from '~/data/profile'
const md = (t: string) => t.replace(/\*\*(.+?)\*\*/g, '<b class="text-ink">$1</b>')
</script>
<template>
  <section id="experience" class="border-y border-line bg-bg2 py-[52px] md:py-[72px]">
    <div class="container-x">
      <h2 class="mb-7 text-[clamp(26px,4vw,36px)] font-bold tracking-tight">Experience</h2>
      <ol class="grid gap-8">
        <li v-for="j in jobs" :key="j.when" class="grid gap-1.5 border-b border-line pb-8 last:border-0 last:pb-0 md:grid-cols-[200px_1fr] md:gap-6">
          <div class="pt-1 text-sm font-semibold text-accent">{{ j.when }}</div>
          <div>
            <h3 class="text-[19px] font-semibold">{{ j.role }} <span class="ml-1.5 text-base font-medium text-mute">{{ j.org }}</span></h3>
            <p v-if="j.sub" class="mb-2.5 mt-0.5 text-sm text-mute">{{ j.sub }}</p>
            <ul class="mt-2.5 grid gap-2">
              <li v-for="p in j.points" :key="p" class="relative pl-[18px] text-soft before:absolute before:left-0 before:top-[.7em] before:size-[7px] before:rounded-full before:bg-accent2" v-html="md(p)" />
            </ul>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>

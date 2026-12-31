<script setup lang="ts">
import { profile, stats } from '~/data/profile'
</script>
<template>
  <section id="top" class="bg-[radial-gradient(900px_400px_at_80%_-10%,rgba(110,168,255,.18),transparent),radial-gradient(700px_360px_at_0_10%,rgba(155,123,255,.14),transparent)] pb-10 pt-14 md:pb-16 md:pt-[88px]">
    <div class="container-x">
      <p class="mb-4 text-sm font-semibold tracking-wide text-accent">{{ profile.title }} · {{ profile.location }}</p>
      <h1 class="max-w-[820px] text-[clamp(34px,6vw,60px)] font-bold leading-[1.1] tracking-tight">I build fast, reliable web products with <span class="text-brand">Laravel</span> and <span class="text-brand">Vue</span>.</h1>
      <p class="mt-5 max-w-[660px] text-[clamp(17px,2.2vw,20px)] text-soft">8+ years across fintech, e-commerce, shipping and SaaS. I design clean APIs, lead small teams and ship products that stay easy to change.</p>
      <div class="mt-7 flex flex-wrap gap-3">
        <UiBtn :href="profile.cv" download>Download CV (PDF)</UiBtn>
        <UiBtn href="#contact" ghost>Get in touch</UiBtn>
      </div>
      <dl class="mt-12 grid gap-3.5 md:grid-cols-3">
        <div v-for="s in stats" :key="s.l" class="rounded-2xl border border-line bg-card p-[18px]">
          <dt class="text-[clamp(20px,3.4vw,30px)] font-extrabold">{{ s.v }}</dt><dd class="mt-0.5 text-sm text-mute">{{ s.l }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>

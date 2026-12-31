<script setup lang="ts">
import { profile } from '~/data/profile'
</script>
<template>
  <section id="contact" class="py-[52px] text-center md:py-[72px]">
    <div class="container-x">
      <h2 class="mb-4 text-[clamp(26px,4vw,36px)] font-bold tracking-tight">Let's work together</h2>
      <p class="mx-auto max-w-[660px] text-[clamp(17px,2.2vw,20px)] text-soft">Open to senior backend and full-stack roles and to well-scoped contract work.</p>
      <div class="mt-7 flex flex-wrap justify-center gap-3">
        <UiBtn :href="`mailto:${profile.email}`">{{ profile.email }}</UiBtn>
        <UiBtn :href="profile.cv" ghost download>Download CV</UiBtn>
      </div>
      <ul class="mt-7 flex flex-wrap justify-center gap-[22px] text-soft">
        <li><a :href="profile.github" target="_blank" rel="noopener" class="underline underline-offset-4">GitHub</a></li>
        <li><a :href="profile.linkedin" target="_blank" rel="noopener" class="underline underline-offset-4">LinkedIn</a></li>
        <li><a :href="`tel:${profile.phoneHref}`" class="underline underline-offset-4">{{ profile.phone }}</a></li>
      </ul>
    </div>
  </section>
</template>

<script setup lang="ts">
import { profile } from '~/data/profile'
const open = ref(false)
const links = [['About', '#about'], ['Experience', '#experience'], ['Projects', '#projects'], ['Skills', '#skills'], ['Contact', '#contact']]
</script>
<template>
  <header class="sticky top-0 z-20 border-b border-line bg-bg/85 backdrop-blur-md">
    <div class="container-x relative flex h-16 items-center justify-between">
      <a href="#top" class="flex items-center gap-2.5 font-bold no-underline" :aria-label="`${profile.name}, home`">
        <span class="grid size-[34px] place-items-center rounded-[10px] bg-brand text-sm font-extrabold text-bg">MI</span>{{ profile.short }}
      </a>
      <button type="button" class="flex size-11 flex-col items-center justify-center gap-1.5 rounded-xl border border-line md:hidden" aria-label="Menu" :aria-expanded="open" @click="open = !open">
        <span class="h-0.5 w-[18px] rounded bg-ink" /><span class="h-0.5 w-[18px] rounded bg-ink" />
      </button>
      <nav aria-label="Main" class="absolute inset-x-0 top-16 flex-col border-b border-line bg-bg px-5 pb-4 pt-2 md:static md:flex md:flex-row md:items-center md:gap-6 md:border-0 md:bg-transparent md:p-0" :class="open ? 'flex' : 'hidden'" @click="open = false">
        <a v-for="l in links" :key="l[1]" :href="l[1]" class="border-b border-line py-3 text-[15px] text-soft no-underline hover:text-ink md:border-0 md:py-0">{{ l[0] }}</a>
        <UiBtn :href="profile.cv" small download class="mt-3 md:mt-0">Download CV</UiBtn>
      </nav>
    </div>
  </header>
</template>

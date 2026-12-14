<script setup lang="ts">
defineProps<{ href: string; ghost?: boolean; small?: boolean; download?: boolean }>()
</script>
<template>
  <a :href="href" :download="download || undefined" class="inline-flex items-center justify-center rounded-full font-bold no-underline hover:brightness-110"
     :class="[small ? 'min-h-[38px] px-4 text-sm' : 'min-h-12 px-[22px]', ghost ? 'border border-line text-ink hover:border-accent' : 'bg-brand text-bg']"><slot /></a>
</template>

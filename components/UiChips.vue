<script setup lang="ts">defineProps<{ items: string[] }>()</script>
<template>
  <ul class="flex flex-wrap gap-2">
    <li v-for="i in items" :key="i" class="rounded-full border border-line bg-white/[.03] px-3 py-1 text-[13px] text-soft">{{ i }}</li>
  </ul>
</template>

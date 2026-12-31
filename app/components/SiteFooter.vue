<script setup lang="ts">
import { profile } from '~/data/profile'
</script>
<template>
  <footer class="border-t border-line py-6 text-center text-sm text-mute"><div class="container-x">© {{ new Date().getFullYear() }} {{ profile.name }} · {{ profile.location }}</div></footer>
</template>

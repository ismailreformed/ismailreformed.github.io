<script setup lang="ts">
import { profile } from '~/data/profile'
const { public: { siteUrl } } = useRuntimeConfig()
const title = `${profile.name} | ${profile.title} (Laravel, Vue, Nuxt)`

useSeoMeta({
  title, description: profile.description,
  ogType: 'profile', ogTitle: `${profile.name} | ${profile.title}`, ogDescription: 'Laravel, Vue.js and Nuxt.js engineer building fintech, e-commerce, shipping and SaaS products.',
  ogUrl: siteUrl || undefined, twitterCard: 'summary'
})
useHead({
  link: siteUrl ? [{ rel: 'canonical', href: siteUrl }] : [],
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org', '@type': 'Person', name: profile.name, jobTitle: profile.title, email: `mailto:${profile.email}`,
      address: { '@type': 'PostalAddress', addressLocality: 'Chittagong', addressCountry: 'BD' },
      worksFor: { '@type': 'Organization', name: 'ReformedTech' },
      knowsAbout: ['Laravel', 'PHP', 'Vue.js', 'Nuxt.js', 'Docker', 'API design', 'Fintech', 'E-commerce'],
      sameAs: [profile.github, profile.linkedin]
    })
  }]
})
</script>
<template>
  <div class="min-h-screen font-sans leading-relaxed">
    <a href="#main" class="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded-lg focus:bg-white focus:px-3 focus:py-2 focus:text-black">Skip to content</a>
    <SiteHeader />
    <main id="main"><SiteHero /><SectionAbout /><SectionExperience /><SectionProjects /><SectionSkills /><SectionContact /></main>
    <SiteFooter />
  </div>
</template>

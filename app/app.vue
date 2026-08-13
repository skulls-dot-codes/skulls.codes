<template>
  <NuxtRouteAnnouncer />

  <main class="container px-16 py-16 lg:px-24 lg:py-0 xl:px-32 mx-auto">
    <NuxtPage />
  </main>
</template>

<script setup lang="ts">
useHead({
  titleTemplate: (titleChunk) => {
    return titleChunk ? `${titleChunk} - skulls.codes` : 'skulls.codes'
  },
  meta: [
    { name: 'description', content: "I'm Austin, a Senior Full Stack Developer" }
  ]
})
</script>
<template>
  <main class="h-screen flex items-center justify-center">
    <div class="text-center">
      <h1 class="text-4xl">Error</h1>
      <h1 class="text-6xl font-extrabold font-mono">{{ error.status }}</h1>
      <Button title="Home" to="/"></Button>
    </div>
  </main>
</template>

<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()
</script>
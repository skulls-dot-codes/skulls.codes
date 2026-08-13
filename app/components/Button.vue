<template>
  <div>
    <NuxtLink :to="to" v-if="to" :class="button">
      <span :class="span">{{ title }}</span>
    </NuxtLink>

    <button :class="button" v-else>
      <span :class="span">{{ title }}</span>
    </button>
  </div>
</template>

<script lang="ts" setup>
  interface Props {
    title: string
    to?: string
    color?: string
    extra?: string
  }
  
  const { title, to, color = 'purple-800', extra } = defineProps<Props>()

  const button = `inline-flex border-2 border-${color} rounded text-xl font-medium m-2 px-1 py-0 ${extra ?? ''}`

  const span = `relative bottom-2 flex justify-center items-center rounded transition-all duration-150 bg-midnight-800 border-2 border-${color} shadow-xl/75 hover:shadow-lg/75 hover:translate-y-0.5 active:shadow-md/75 active:translate-y-1.5 px-8 py-2`
</script>
<template>
  <fieldset class="border-2 border-purple-800 rounded-xl p-4 w-fit">
    <legend class="flex items-center text-xl px-2">🎵 Last played:</legend>

    <div class="flex items-center animate-pulse gap-4 mb-2" v-if="status === 'pending'">
      <div class="size-25 rounded bg-purple-900"></div>

      <div>
        <div class="h-8 w-84 rounded bg-purple-900 mb-4"></div>

        <div class="grid grid-cols-2 gap-4">
          <div class="col-span-1 h-6 rounded bg-purple-900"></div>
          <div class="col-span-1 h-6 rounded bg-purple-900"></div>
        </div>
      </div>
        
    </div>

    <div v-if="error">
      <h3 class="text-3xl mb-2">Could not get last played song!</h3>
    </div>

    <div class="flex items-center gap-4 mb-2" v-if="status === 'success' && data">
      <div class="group">
        <div class="transition rotate-none motion-safe:group-hover:animate-record bg-[url(/images/record.svg)]">
          <a :href="data.album.external_urls.spotify" target="_blank">
            <img :src="data.album.images[1].url" height="100px" width="100px" :alt="data.album.name" class="transition motion-safe:group-hover:rounded-full motion-safe:group-hover:scale-50" />
          </a>
        </div>
      </div>

      <div>
        <h3 class="text-3xl font-semibold">
          <a :href="data.external_urls.spotify" target="_blank" class="hover:underline hover:decoration-emerald-500">
            {{ data.name }}
          </a>
        </h3>

        <h4 class="text-xl">
          <a :href="data.artists[0].external_urls.spotify" target="_blank" class="font-medium hover:underline hover:decoration-emerald-500">
            {{ data.artists[0].name }}
          </a>

          -

          <a :href="data.album.external_urls.spotify" class="hover:underline hover:decoration-emerald-500">
            {{ data.album.name }}
          </a>
        </h4>
      </div>
    </div>
  </fieldset>
</template>

<script lang="ts" setup>
const { data, status, error } = await useFetch('/api/spotify/playing')
</script>

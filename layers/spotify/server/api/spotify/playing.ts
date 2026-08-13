import type { H3Event } from 'h3'

import { getCurrentlyPlaying } from '#layers/spotify/server/utils/spotify'

export default defineEventHandler(async (event) => {
  return await cachedCurrentlyPlaying(event)
})

const cachedCurrentlyPlaying = defineCachedFunction(async (event: H3Event) => {
  const playing = await getCurrentlyPlaying()

  return playing.items[0].track
}, {
  maxAge: 60,
  name: 'playing',
  getKey: (event: H3Event) => event.path
})
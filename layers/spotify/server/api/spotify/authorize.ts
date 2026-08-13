import process from 'node:process'

export default defineEventHandler(async (event) => {
  // Create new URL params
  const params = new URLSearchParams()

  // Set required URL params for an authorization token
  for (const [key, value] of Object.entries({
      response_type: 'code',
      client_id: process.env.SPOTIFY_CLIENT_ID,
      scope: 'user-read-currently-playing user-read-recently-played',
      redirect_uri: process.env.SPOTIFY_REDIRECT_URL,
      state: Math.random().toString(36).substring(2, 18)
  })) { if (value) params.append(key, value) }

  // Redirect to Spotify authorization
  await sendRedirect(
    event,
    'https://accounts.spotify.com/authorize?' + params.toString(),
    302)
})

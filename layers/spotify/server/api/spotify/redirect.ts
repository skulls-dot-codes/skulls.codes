import { getAccessToken, setAccessToken } from '#layers/spotify/server/utils/spotify'

export default defineEventHandler(async (event) => {
  // Get URL query params
  const { code, error } = getQuery(event)

  // Return error if one exists
  if (error) return error

  // Was able to get code param
  if (code) {
    // Get new access token
    const response = await getAccessToken(code.toString())

    // Set new access token
    await setAccessToken(response)

    // Redirect to index
    await sendRedirect(event, '/', 302)
  // Unable to get code param
  } else {
    throw new Error("Unable to get authorization code from Spotify")
  }
})
import { Buffer } from 'node:buffer'
import process from 'node:process'
import { kv } from '@nuxthub/kv'

interface Client {
  base?: string,
  endpoint?: string,
  method?: string,
  authorization?: 'basic' | 'token',
  headers?: object,
  body?: object | null
}

/**
 * Gets basic or bearer authorization header string
 * @param {string} type 'basic' or 'token'
 * @returns {string} authorization header
 * @throws {Error} if there is no access token
 * @throws {TypeError} if type is not 'basic' or 'token'
 */
async function getAuthorization (type: string): Promise<string> {
  switch (type) {
    case 'basic':
      // Return basic auth with base64 encoded string of SPOTIFY_CLIENT_ID:SPOTIFY_CLIENT_SECRET
      return 'Basic ' + (Buffer.from(`${process.env.SPOTIFY_CLIENT_ID}:${process.env.SPOTIFY_CLIENT_SECRET}`).toString('base64'))
    case 'token':
      // Throw Error if no access token exists in storage
      if (! await await kv.has('spotify:access_token')) throw new Error("Application has no access token from Spotify")

      // Return access token from storage
      return `Bearer ${await kv.get('spotify:access_token')}`
    default:
      // Throw TypeError if type is no 'basic' or 'token'
      throw new TypeError("Authorization type must be 'basic' or 'token'")
  }
}

/**
 * Fetches response from Spotify
 * @param {Client} object set Client properties
 * @returns {Promise} JSON response from Spotify
 */
export const client = async (
  {
    base = 'https://api.spotify.com/v1/',
    endpoint = '',
    method = 'GET',
    authorization = 'basic',
    headers = {},
    body = null
  }: Client
): Promise<any> => {
  // Set fetch options
  let options = {
    headers: {
      Authorization: await getAuthorization(authorization),
      ...headers
    },
    method
  }

  // Body parameter was included
  if (body) {
    // Create new URL params
    const params = new URLSearchParams()

    // Append body object properties to URL params
    for (const [key, value] of Object.entries(body)) { if (value) params.append(key, value) }

    // Add body to options
    Object.assign(options, { body: params.toString() })
  }

  // Fetch response from Spotify
  const response = await fetch(`${base}${endpoint}`, options)

  // Return response JSON
  return await response.json()
}
import process from 'node:process'
import { kv } from '@nuxthub/kv'
import { client } from '#layers/spotify/server/utils/client'

interface Token {
  access_token: string,
  token_type: string,
  scope: string,
  expires_in: number,
  refresh_token: string
}

/**
 * Exchanges authorization code for an access token
 * @param {string} code authorization code
 * @returns {Promise<Token>}
 */
export const getAccessToken = async (code: string): Promise<Token> => {
  return await client({
    base: 'https://accounts.spotify.com/',
    endpoint: 'api/token',
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: {
      grant_type: 'authorization_code',
      code: code,
      redirect_uri: process.env.SPOTIFY_REDIRECT_URL
    }
  })
}

/**
 * Gets a new refresh token
 * @returns {Promise<Token>}
 */
export const refreshAccessToken = async (): Promise<Token> => {
  return await client({
    base: 'https://accounts.spotify.com/',
    endpoint: 'api/token',
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: {
      grant_type: 'refresh_token',
      refresh_token: await kv.get('spotify:refresh_token')
    }
  })
}

/**
 * Sets access and/or refresh token with expiration in storage
 * @param {Token} response token response
 * @returns {Promise<void>}
 */
export const setAccessToken = async (response: Token): Promise<void> => {
  // Sets new access token
  await kv.set('spotify:access_token', response.access_token)

  // Set new expires
  await kv.set('spotify:expires', new Date(Date.now() + (response.expires_in * 1000)))

  // Sets new refresh token if included
  if (response.refresh_token) await kv.set('spotify:refresh_token', response.refresh_token)
}

/**
 * Gets the last recently played track
 * @returns {Promise<object>}
 */
export const recentlyPlayed = async (): Promise<object> => {
  return await client({
    endpoint: 'me/player/recently-played?limit=1',
    authorization: 'token'
  })
}

/**
 * 
 * @returns {Promise}
 */
export const getCurrentlyPlaying = async (): Promise<any> => {
  // Current DateTime
  const now = new Date()

  // Gets current token expiration
  const expires = await kv.get('spotify:expires')

  // Token expiration exists and is in the future
  if (expires && now < new Date(expires.toString())) {
    // Get recently played
    return recentlyPlayed()

  // Token expiration does not exist or is in the past
  } else {
    // Get new refresh token
    const refresh = await refreshAccessToken()

    // Set refresh token in storage
    await setAccessToken(refresh)

    // Get recently played
    return recentlyPlayed()
  }
}
import { defineEventHandler, getQuery, createError } from 'h3'
import redis from '../utils/redis'
import axios from 'axios'

export default defineEventHandler(async (event) => {
  const query = getQuery(event)
  const key = query.key as string
  const url = query.url as string

  if (!key || !url) {
    throw createError({ statusCode: 400, statusMessage: 'Missing key or url' })
  }

  // Check cache
  const cached = await redis.get(key)
  if (cached) {
    console.log(`[CACHE HIT] Key: ${key}`)
    return JSON.parse(cached)
  }

  console.log(`[CACHE MISS] Key: ${key}`)
  // Fetch and cache
  const response = await axios.get(url)
  await redis.set(key, JSON.stringify(response.data), 'EX', 60)
  console.log(`[CACHE SET] Key: ${key} for 60s`)


  return response.data
});



import { defineEventHandler } from 'h3'
import redis from '../utils/redis'

export default defineEventHandler(async () => {
  // Fetch all keys from Redis
  const keys = await redis.keys('*')
  const data: Record<string, any> = {}

  for (const key of keys) {
    const value = await redis.get(key)
    if (value) {
      try {
        data[key] = JSON.parse(value)
      } catch {
        data[key] = value
      }
    }
  }

  return data
})

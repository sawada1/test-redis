
import { useFetch } from '#app'

export async function useCachedApi<T>(key: string, url: string): Promise<T> {
  const { data, error } = await useFetch<T>('/api/cache', {
    params: { key, url }
  })

  if (error.value) {
    throw error.value
  }

  return data.value as T
}

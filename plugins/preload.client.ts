import { useProjectsStore } from '~/stores/projects'
import { useFetch , defineNuxtPlugin } from '#app'

export default defineNuxtPlugin(async () => {
  const { data } = await useFetch<Record<string, any>>('/api/preload')

  if (data.value) {
    const store = useProjectsStore()

    if (data.value.projects) {
      store.projects = data.value.projects
      store.loaded = true
    }

    if (data.value.projectsAbout) {
      store.projectsAbout = data.value.projectsAbout
    }
  }
})

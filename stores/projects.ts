import { defineStore } from 'pinia'
import { useCachedApi } from './../composables/useCachedApi';

interface Project {
  id: number
  title: string
}

export const useProjectsStore = defineStore('projects', {
  state: () => ({
    projects: [] as Project[],
    projectsAbout: [] as Project[],
  }),
  actions: {
    async fetchProjects() {
       if (this.projects.length > 0) {
        // ✅ Already cached in Pinia for this session
        return
      }
      this.projects = await useCachedApi<Project[]>('projects', 'https://jsonplaceholder.typicode.com/posts?_limit=10')
    },
    async fetchProjectsAbout() {
         if (this.projectsAbout.length > 0) {
        // ✅ Already cached in Pinia for this session
        return
      }
      this.projectsAbout = await useCachedApi<Project[]>('projects', 'https://jsonplaceholder.typicode.com/posts?_limit=20')
    },
  },
   // 👇 Add this to auto-hydrate Pinia from SSR state
  hydrate(state, initialState) {
    state.projects = initialState.projects || []
    state.projectsAbout = initialState.projectsAbout || []},
})

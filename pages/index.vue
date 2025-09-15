<script setup lang="ts">
import { useProjectsStore } from '~/stores/projects'
const projectsStore = useProjectsStore()
await projectsStore.fetchProjects()
</script>

<template>
  <div>
    <h1>Projects</h1>
    <ul>
      <li v-for="p in projectsStore.projects" :key="p.id">{{ p.title }}</li>
    </ul>
  </div>
</template>

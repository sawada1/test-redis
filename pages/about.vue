<script setup lang="ts">
import { useProjectsStore } from '~/stores/projects'
const projectsStore = useProjectsStore()
await projectsStore.fetchProjectsAbout()
</script>

<template>
  <div>
    <h1>About Projects</h1>
    <ul>
      <li v-for="p in projectsStore.projectsAbout" :key="p.id">{{ p.title }}</li>
    </ul>
  </div>
</template>

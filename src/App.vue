<script setup>
import NavBar from './components/NavBar.vue'
import { useNotificationWatchers } from './composables/useNotificationWatchers'

useNotificationWatchers()
</script>

<template>
  <NavBar />
  <router-view />
</template>
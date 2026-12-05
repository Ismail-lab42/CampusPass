<script setup>
import { useAuthStore } from '../stores/auth'
const auth = useAuthStore()
</script>

<template>
  <div v-if="auth.user" style="padding: 1rem">
    <h1>Profile</h1>
    <p><strong>Name:</strong> {{ auth.user.name }}</p>
    <p><strong>Email:</strong> {{ auth.user.email }}</p>
    <p><strong>Role:</strong> {{ auth.user.role }}</p>
  </div>
</template>
<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const auth = useAuthStore()
const router = useRouter()

const email = ref('')
const password = ref('')
const role = ref('student')

function handleLogin() {
  auth.login(email.value, role.value)
  router.push('/profile')
}
</script>

<template>
  <div class="auth-card">
    <h1>CampusNest</h1>
    <form @submit.prevent="handleLogin">
      <input v-model="email" type="email" placeholder="Email" />
      <input v-model="password" type="password" placeholder="Password" />
      <select v-model="role">
        <option value="student">Student</option>
        <option value="landlord">Landlord</option>
        <option value="moderator">Moderator</option>
      </select>
      <button type="submit">Login</button>
    </form>
  </div>
</template>

<style scoped>
.auth-card { max-width: 360px; margin: 3rem auto; display: flex; flex-direction: column; gap: 0.75rem; }
form { display: flex; flex-direction: column; gap: 0.75rem; }
input, select, button { padding: 0.65rem; font-size: 1rem; }
</style>

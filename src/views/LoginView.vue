<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const auth = useAuthStore()
const router = useRouter()

const email = ref('')
const password = ref('')
const role = ref('student')
const showPassword = ref(false)
const error = ref('')

const roleInfo = {
  student: 'Find rooms, book viewings and report repairs',
  landlord: 'List rooms, answer requests and manage repairs',
  moderator: 'Review listings and verify landlords',
}

function handleLogin() {
  error.value = ''
  if (!/^\S+@\S+\.\S+$/.test(email.value)) {
    error.value = 'Enter a valid email address'
    return
  }
  if (password.value.length < 6) {
    error.value = 'Password must be at least 6 characters'
    return
  }
  auth.login(email.value, role.value)
  router.push('/home')
}
</script>

<template>
  <div class="auth-wrap">
    <div class="card auth-card">
      <h1>CampusPass</h1>
      <p class="page-sub">Find, book and manage student rooms near campus.</p>

      <form class="stack" @submit.prevent="handleLogin">
        <div class="field">
          <label for="email">Email</label>
          <input id="email" v-model="email" type="email" placeholder="you@graduate.utm.my" />
        </div>

        <div class="field">
          <label for="password">Password</label>
          <div class="pw">
            <input
              id="password"
              v-model="password"
              :type="showPassword ? 'text' : 'password'"
              placeholder="At least 6 characters"
            />
            <button type="button" class="btn btn-sm" @click="showPassword = !showPassword">
              {{ showPassword ? 'Hide' : 'Show' }}
            </button>
          </div>
        </div>

        <div class="field">
          <label for="role">I am a</label>
          <select id="role" v-model="role">
            <option value="student">Student</option>
            <option value="landlord">Landlord</option>
            <option value="moderator">Moderator</option>
          </select>
          <span class="muted hint">{{ roleInfo[role] }}</span>
        </div>

        <p v-if="error" class="error">{{ error }}</p>
        <button type="submit" class="btn btn-primary">Log in</button>
      </form>
    </div>
  </div>
</template>

<style scoped>
.auth-wrap { min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 1rem; }
.auth-card { width: 100%; max-width: 400px; padding: 1.75rem; }
.pw { display: flex; gap: 0.5rem; }
.pw input { flex: 1; }
.hint { font-size: 0.85rem; }
</style>
<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const auth = useAuthStore()
const router = useRouter()

const linksByRole = {
  student: [
    { to: '/listings', label: 'Find a Room' },
    { to: '/bookings', label: 'My Bookings' },
    { to: '/repairs', label: 'My Repairs' },
  ],
  landlord: [
    { to: '/my-rooms', label: 'My Rooms' },
    { to: '/repair-list', label: 'Repairs' },
  ],
  moderator: [{ to: '/queue', label: 'Review Queue' }],
}

const links = computed(() => linksByRole[auth.user?.role] ?? [])

function logout() {
  auth.logout()
  router.push('/login')
}
</script>

<template>
  <nav v-if="auth.user" class="nav">
    <router-link v-for="link in links" :key="link.to" :to="link.to">
      {{ link.label }}
    </router-link>
    <router-link to="/profile">Profile</router-link>
    <span class="bell" title="Notifications">🔔</span>
    <button @click="logout">Logout</button>
  </nav>
</template>

<style scoped>
.nav { display: flex; gap: 1rem; padding: 0.75rem 1rem; border-bottom: 1px solid #ddd; align-items: center; }
.nav a { color: #555; text-decoration: none; padding-bottom: 2px; }
.nav a.router-link-active { color: #1a56db; font-weight: bold; border-bottom: 2px solid #1a56db; }
.bell { margin-left: auto; cursor: pointer; }
</style>
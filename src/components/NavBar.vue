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
    <button @click="logout">Logout</button>
  </nav>
</template>

<style scoped>
.nav { display: flex; gap: 1rem; padding: 0.75rem 1rem; border-bottom: 1px solid #ddd; align-items: center; }
.nav button { margin-left: auto; }
</style>
<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { useNotificationsStore } from '../stores/notifications'

const auth = useAuthStore()
const notifications = useNotificationsStore()
const router = useRouter()
const open = ref(false)

const linksByRole = {
  student: [
    { to: '/listings', label: 'Find a Room' },
    { to: '/bookings', label: 'My Bookings' },
    { to: '/viewings', label: 'Viewings' },
    { to: '/repairs', label: 'My Repairs' },
  ],
  landlord: [
    { to: '/my-rooms', label: 'My Rooms' },
    { to: '/repair-list', label: 'Repairs' },
    { to: '/verification', label: 'Verification' },
  ],
  moderator: [
    { to: '/queue', label: 'Review Queue' },
    { to: '/verification', label: 'Verification' },
  ],
}

const links = computed(() => linksByRole[auth.user?.role] ?? [])

function toggleBell() {
  open.value = !open.value
  if (!open.value) notifications.markAllRead()
}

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

    <div class="bell-wrap">
      <button class="bell" @click="toggleBell">
        🔔 <span v-if="notifications.unread" class="badge">{{ notifications.unread }}</span>
      </button>
      <div v-if="open" class="dropdown">
        <p v-if="notifications.items.length === 0">No notifications</p>
        <div v-for="n in notifications.items" :key="n.id" class="item" :class="{ unread: !n.read }">
          {{ n.message }}
        </div>
      </div>
    </div>

    <button @click="logout">Logout</button>
  </nav>
</template>

<style scoped>
.nav { display: flex; gap: 1rem; padding: 0.75rem 1rem; border-bottom: 1px solid #ddd; align-items: center; }
.nav a { color: #555; text-decoration: none; padding-bottom: 2px; }
.nav a.router-link-active { color: #1a56db; font-weight: bold; border-bottom: 2px solid #1a56db; }
.bell-wrap { position: relative; margin-left: auto; }
.badge { background: #c0392b; color: white; border-radius: 999px; padding: 0 0.4rem; font-size: 0.75rem; }
.dropdown { position: absolute; right: 0; top: 2.5rem; width: 280px; background: white; border: 1px solid #ddd; border-radius: 6px; z-index: 10; }
.item { padding: 0.6rem 0.75rem; border-bottom: 1px solid #eee; font-size: 0.9rem; }
.item.unread { background: #eef4ff; font-weight: bold; }
</style>
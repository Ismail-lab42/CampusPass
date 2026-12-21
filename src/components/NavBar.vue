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
    { to: '/handover', label: 'Handover' },
    { to: '/repairs', label: 'My Repairs' },
  ],
  landlord: [
    { to: '/my-rooms', label: 'My Rooms' },
    { to: '/booking-requests', label: 'Requests' },
    { to: '/manage-viewings', label: 'Viewings' },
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
  <header v-if="auth.user" class="nav">
    <router-link to="/home" class="brand">CampusPass</router-link>

    <nav class="links">
      <router-link v-for="link in links" :key="link.to" :to="link.to">
        {{ link.label }}
      </router-link>
      <router-link to="/profile">Profile</router-link>
    </nav>

    <div class="actions">
      <div class="bell-wrap">
        <button class="bell" title="Notifications" @click="toggleBell">
          🔔
          <span v-if="notifications.unread" class="badge">{{ notifications.unread }}</span>
        </button>
        <div v-if="open" class="dropdown">
          <p v-if="notifications.items.length === 0" class="empty-note">No notifications</p>
          <div v-for="n in notifications.items" :key="n.id" class="item" :class="{ unread: !n.read }">
            {{ n.message }}
          </div>
        </div>
      </div>
      <span class="role chip chip-info">{{ auth.user.role }}</span>
      <button class="btn btn-sm logout" @click="logout">Logout</button>
    </div>
  </header>
</template>

<style scoped>
.nav {
  display: flex;
  align-items: center;
  gap: 1.25rem;
  padding: 0.6rem 1.25rem;
  background: var(--brand-dark);
  color: #fff;
  flex-wrap: wrap;
}
.brand { color: #fff; font-weight: 700; font-size: 1.1rem; text-decoration: none; }
.links { display: flex; gap: 0.25rem; flex-wrap: wrap; flex: 1; }
.links a {
  color: #dbe7ff;
  text-decoration: none;
  padding: 0.35rem 0.7rem;
  border-radius: 6px;
  font-size: 0.92rem;
}
.links a:hover { background: rgba(255, 255, 255, 0.12); }
.links a.router-link-active { background: rgba(255, 255, 255, 0.2); color: #fff; font-weight: 600; }
.actions { display: flex; align-items: center; gap: 0.75rem; }
.bell-wrap { position: relative; }
.bell { background: none; border: none; cursor: pointer; font-size: 1.1rem; color: #fff; padding: 0.2rem 0.4rem; }
.badge { background: var(--bad); color: #fff; border-radius: 999px; padding: 0 0.4rem; font-size: 0.72rem; }
.dropdown {
  position: absolute;
  right: 0;
  top: 2.4rem;
  width: 290px;
  background: #fff;
  color: var(--ink);
  border: 1px solid var(--line);
  border-radius: 8px;
  box-shadow: var(--shadow);
  z-index: 20;
  max-height: 320px;
  overflow-y: auto;
}
.item { padding: 0.6rem 0.75rem; border-bottom: 1px solid var(--line); font-size: 0.9rem; }
.item.unread { background: var(--brand-soft); font-weight: 600; }
.empty-note { padding: 0.75rem; margin: 0; color: var(--muted); }
.role { text-transform: capitalize; }
.logout { background: transparent; color: #fff; border-color: rgba(255, 255, 255, 0.4); }
.logout:hover { background: rgba(255, 255, 255, 0.15); }
</style>
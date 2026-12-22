<script setup>
import { computed } from 'vue'
import { useAuthStore } from '../stores/auth'
import { useNotificationsStore } from '../stores/notifications'

const auth = useAuthStore()
const notifications = useNotificationsStore()

const cardsByRole = {
  student: [
    { to: '/listings', title: 'Find a Room', text: 'Search and filter rooms near campus.' },
    { to: '/bookings', title: 'My Bookings', text: 'Track your booking requests.' },
    { to: '/viewings', title: 'Viewings', text: 'Book a time to see a room.' },
    { to: '/handover', title: 'Senior-to-junior handover', text: 'Take over a room from a graduating senior.' },
    { to: '/repairs', title: 'My Repairs', text: 'Report a problem and follow its progress.' },
  ],
  landlord: [
    { to: '/my-rooms', title: 'My Rooms', text: 'Create and manage your listings.' },
    { to: '/booking-requests', title: 'Booking requests', text: 'Accept or decline requests.' },
    { to: '/manage-viewings', title: 'Viewing slots', text: 'Offer times for students to visit.' },
    { to: '/repair-list', title: 'Repairs', text: 'Update the status of repair tickets.' },
    { to: '/verification', title: 'Verification', text: 'Submit documents to get a verified badge.' },
  ],
  moderator: [
    { to: '/queue', title: 'Review Queue', text: 'Approve or reject listings.' },
    { to: '/verification', title: 'Verification', text: 'Verify landlord documents.' },
  ],
}

const cards = computed(() => cardsByRole[auth.user?.role] ?? [])
const name = computed(() => auth.user?.name || auth.user?.email)
</script>

<template>
  <div v-if="auth.user" class="page">
    <h1>Hi, {{ name }}</h1>
    <p class="page-sub">
      You are signed in as a {{ auth.user.role }}.
      <span v-if="notifications.unread">
        You have {{ notifications.unread }} unread notification{{ notifications.unread > 1 ? 's' : '' }}.
      </span>
    </p>

    <div class="grid">
      <router-link v-for="c in cards" :key="c.to" :to="c.to" class="card tile">
        <p class="card-title">{{ c.title }}</p>
        <p class="muted">{{ c.text }}</p>
      </router-link>
    </div>
  </div>
</template>

<style scoped>
.tile { text-decoration: none; color: inherit; margin-bottom: 0; }
.tile:hover { border-color: var(--brand); }
.tile p:last-child { margin: 0; }
</style>
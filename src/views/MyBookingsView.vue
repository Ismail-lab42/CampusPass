<script setup>
const bookings = [
  { id: 1, room: 'Single room near UTM Gate 1', date: '2026-12-20', status: 'pending' },
  { id: 2, room: 'Shared room, furnished', date: '2026-12-22', status: 'accepted' },
  { id: 3, room: 'Master room with aircond', date: '2027-01-05', status: 'declined' },
]
</script>

<template>
  <div style="padding: 1rem">
    <h1>My Bookings</h1>
    <div v-for="b in bookings" :key="b.id" class="row">
      <span>{{ b.room }} ({{ b.date }})</span>
      <span class="chip" :class="b.status">{{ b.status }}</span>
    </div>
    <!-- TODO (Ibrahim): read bookings from shared state so new requests appear here -->
  </div>
</template>

<style scoped>
.row { display: flex; justify-content: space-between; padding: 0.75rem 0; border-bottom: 1px solid #eee; }
.chip { padding: 0.2rem 0.6rem; border-radius: 999px; font-size: 0.85rem; color: white; }
.pending { background: #e6a700; }
.accepted { background: #2e9e5b; }
.declined { background: #c0392b; }
</style>

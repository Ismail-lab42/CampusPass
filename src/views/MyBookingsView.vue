<script setup>
import { useBookingsStore } from '../stores/bookings'

const store = useBookingsStore()
</script>

<template>
  <div style="padding: 1rem">
    <h1>My Bookings</h1>

    <p v-if="store.bookings.length === 0">No bookings yet</p>

    <div v-for="b in store.bookings" :key="b.id" class="row">
      <span>{{ b.room }} ({{ b.date }})</span>
      <span class="right">
        <span class="chip" :class="b.status">{{ b.status }}</span>
        <button v-if="b.status === 'pending'" @click="store.cancelBooking(b.id)">
          Cancel
        </button>
      </span>
    </div>
  </div>
</template>

<style scoped>
.row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem 0;
  border-bottom: 1px solid #eee;
}

.right {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.chip {
  padding: 0.2rem 0.6rem;
  border-radius: 999px;
  font-size: 0.85rem;
  color: white;
}

.pending {
  background: #e6a700;
}

.accepted {
  background: #2e9e5b;
}

.declined {
  background: #c0392b;
}

.cancelled {
  background: #888;
}

button {
  padding: 0.3rem 0.7rem;
}
</style>

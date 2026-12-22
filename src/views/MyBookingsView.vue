<script setup>
import { useBookingsStore } from '../stores/bookings'

const store = useBookingsStore()

const hints = {
  pending: 'Waiting for the landlord to reply',
  accepted: 'Accepted. The landlord will contact you.',
  declined: 'Declined. Try another room.',
  cancelled: 'You cancelled this request',
}
</script>

<template>
  <div class="page">
    <h1>My Bookings</h1>
    <p class="page-sub">Your booking requests and the landlord's replies.</p>

    <div v-if="store.bookings.length === 0" class="empty">No bookings yet</div>

    <div v-for="b in store.bookings" :key="b.id" class="card">
      <div class="row-between">
        <div>
          <p class="card-title">{{ b.room }}</p>
          <p class="muted">
            Move-in {{ b.date }}<span v-if="b.months"> · {{ b.months }} month{{ b.months > 1 ? 's' : '' }}</span>
          </p>
          <p class="muted hint">{{ hints[b.status] }}</p>
        </div>
        <div class="toolbar">
          <span class="chip" :class="b.status">{{ b.status }}</span>
          <button v-if="b.status === 'pending'" class="btn btn-sm btn-danger" @click="store.cancelBooking(b.id)">
            Cancel
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.hint { font-size: 0.9rem; margin: 0; }
</style>

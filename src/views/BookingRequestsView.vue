<script setup>
import { computed } from 'vue'
import { useBookingsStore } from '../stores/bookings'

const store = useBookingsStore()

const pending = computed(() => store.bookings.filter((b) => b.status === 'pending'))
const decided = computed(() => store.bookings.filter((b) => b.status !== 'pending'))
</script>

<template>
  <div class="page">
    <h1>Booking requests</h1>
    <p class="page-sub">{{ store.pendingCount }} waiting for your decision.</p>

    <h2>Waiting</h2>
    <div v-if="pending.length === 0" class="empty">No pending requests</div>
    <div v-for="b in pending" :key="b.id" class="card">
      <div class="row-between">
        <div>
          <p class="card-title">{{ b.room }}</p>
          <p class="muted">
            Move-in {{ b.date }}<span v-if="b.months"> · {{ b.months }} month{{ b.months > 1 ? 's' : '' }}</span>
          </p>
          <p v-if="b.message" class="muted">"{{ b.message }}"</p>
        </div>
        <div class="toolbar">
          <button class="btn btn-primary btn-sm" @click="store.setStatus(b.id, 'accepted')">Accept</button>
          <button class="btn btn-sm btn-danger" @click="store.setStatus(b.id, 'declined')">Decline</button>
        </div>
      </div>
    </div>

    <h2>Decided</h2>
    <div v-if="decided.length === 0" class="empty">Nothing decided yet</div>
    <div v-else class="card">
      <div v-for="b in decided" :key="b.id" class="list-row">
        <span>{{ b.room }} ({{ b.date }})</span>
        <span class="chip" :class="b.status">{{ b.status }}</span>
      </div>
    </div>
  </div>
</template>

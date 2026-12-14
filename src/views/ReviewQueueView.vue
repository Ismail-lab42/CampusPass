<script setup>
import { listings } from '../data/listings'
import { useReviewsStore } from '../stores/reviews'

const store = useReviewsStore()
</script>

<template>
  <div style="padding: 1rem">
    <h1>Review Queue</h1>
    <div v-for="l in listings" :key="l.id" class="row">
      <span>{{ l.title }} ({{ l.area }}, RM{{ l.rent }})</span>
      <span class="chip" :class="store.statusOf(l.id)">{{ store.statusOf(l.id) }}</span>
      <span>
        <button @click="store.setStatus(l.id, 'approved')">Approve</button>
        <button @click="store.setStatus(l.id, 'rejected')">Reject</button>
      </span>
    </div>
  </div>
</template>

<style scoped>
.row { display: flex; justify-content: space-between; align-items: center; gap: 1rem; padding: 0.75rem 0; border-bottom: 1px solid #eee; }
.chip { padding: 0.2rem 0.6rem; border-radius: 999px; font-size: 0.85rem; color: white; }
.pending { background: #e6a700; }
.approved { background: #2e9e5b; }
.rejected { background: #c0392b; }
button { padding: 0.4rem 0.8rem; margin-left: 0.25rem; }
</style>
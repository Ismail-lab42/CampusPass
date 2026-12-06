<script setup>
import { ref } from 'vue'

const statuses = ['Reported', 'Acknowledged', 'In Progress', 'Resolved', 'Closed']

const tickets = ref([
  { id: 1, title: 'Ceiling fan not working', room: 'Room A', urgency: 'high', status: 'Reported' },
  { id: 2, title: 'Leaking tap', room: 'Room B', urgency: 'medium', status: 'In Progress' }
])

function updateStatus(ticketId, newStatus) {
  const target = tickets.value.find((item) => item.id === ticketId)
  if (target) {
    target.status = newStatus
  }
}
</script>

<template>
  <div style="padding: 1rem">
    <h1>Repair Requests</h1>
    <div v-for="t in tickets" :key="t.id" class="row">
      <span>{{ t.title }} ({{ t.room }})</span>
      <div class="meta">
        <span>{{ t.urgency }} · {{ t.status }}</span>
        <select
          :value="t.status"
          aria-label="Update Status"
          @change="updateStatus(t.id, $event.target.value)"
        >
          <option v-for="st in statuses" :key="st" :value="st">
            {{ st }}
          </option>
        </select>
      </div>
    </div>
  </div>
</template>

<style scoped>
.row { display: flex; justify-content: space-between; align-items: center; padding: 0.75rem 0; border-bottom: 1px solid #eee; }
.meta { display: flex; align-items: center; gap: 0.75rem; }
</style>
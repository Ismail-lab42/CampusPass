<script setup>
const tickets = [
  { id: 1, title: 'Ceiling fan not working', room: 'Room A', urgency: 'high', status: 'Reported' },
  { id: 2, title: 'Leaking tap', room: 'Room B', urgency: 'medium', status: 'In Progress' },
]
</script>

<template>
  <div style="padding: 1rem">
    <h1>Repair Requests</h1>
    <div v-for="t in tickets" :key="t.id" class="row">
      <span>{{ t.title }} ({{ t.room }})</span>
      <span>{{ t.urgency }} · {{ t.status }}</span>
      <!-- TODO (Nabila): add an Update Status dropdown per ticket -->
    </div>
  </div>
</template>

<style scoped>
.row { display: flex; justify-content: space-between; padding: 0.75rem 0; border-bottom: 1px solid #eee; }
</style>
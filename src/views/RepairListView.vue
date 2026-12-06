<script setup>
import { useRepairsStore, STEPS } from '../stores/repairs'
const store = useRepairsStore()
</script>

<template>
  <div style="padding: 1rem">
    <h1>Repair Requests</h1>
    <div v-for="t in store.tickets" :key="t.id" class="row">
      <span>{{ t.title }} ({{ t.room }})</span>
      <span>{{ t.urgency }}</span>
      <select :value="t.status" @change="store.setStatus(t.id, $event.target.value)">
        <option v-for="s in STEPS" :key="s" :value="s">{{ s }}</option>
      </select>
    </div>
  </div>
</template>

<style scoped>
.row { display: flex; justify-content: space-between; align-items: center; gap: 1rem; padding: 0.75rem 0; border-bottom: 1px solid #eee; }
select { padding: 0.4rem; }
</style>
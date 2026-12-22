<script setup>
import { ref, computed } from 'vue'
import { useRepairsStore, STEPS } from '../stores/repairs'
const store = useRepairsStore()
const statusFilter = ref('')
const rank = { high: 0, medium: 1, low: 2 }
const shown = computed(() =>
 store.tickets
 .filter((t) => !statusFilter.value || t.status === statusFilter.value)
 .sort((a, b) => (rank[a.urgency] ?? 3) - (rank[b.urgency] ?? 3))
)
const openCount = computed(() => store.tickets.filter((t) => t.status !== 'Closed').length)
const urgentCount = computed(
 () => store.tickets.filter((t) => t.urgency === 'high' && t.status !== 'Closed').length
)
</script>
<template>
 <div class="page">
 <h1>Repair Requests</h1>
 <p class="page-sub">{{ openCount }} open · {{ urgentCount }} high urgency. Most urgent first.</p>
 <div class="toolbar">
 <select v-model="statusFilter">
 <option value="">All statuses</option>
 <option v-for="s in STEPS" :key="s" :value="s">{{ s }}</option>
 </select>
 </div>
 <div v-if="shown.length === 0" class="empty">No tickets match</div>
 <div v-for="t in shown" :key="t.id" class="card">
 <div class="row-between">
 <div>
 <p class="card-title">{{ t.title }}</p>
 <p class="muted">{{ t.room }}<span v-if="t.category"> · {{ t.category }}</span></p>
 <p v-if="t.description" class="muted">{{ t.description }}</p>
 </div>
 <div class="toolbar">
 <span class="chip" :class="t.urgency">{{ t.urgency }}</span>
 <select :value="t.status" @change="store.setStatus(t.id, $event.target.value)">
 <option v-for="s in STEPS" :key="s" :value="s">{{ s }}</option>
 </select>
 <router-link :to="'/repairs/' + t.id" class="btn btn-sm">Open</router-link>
 </div>
 </div>
 </div>
 </div>
</template>
<style scoped>
.card p { margin: 0 0 0.25rem; }
.btn { text-decoration: none; }
</style>

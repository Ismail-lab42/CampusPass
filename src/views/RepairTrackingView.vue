<script setup>
import { ref, computed } from 'vue'

const steps = ['Reported', 'Acknowledged', 'In Progress', 'Resolved', 'Closed']


const ticket = ref({
  id: 1,
  title: 'Ceiling fan not working',
  status: 'In Progress',
  timestamps: {
    Reported: '05 Dec 2026, 09:15',
    Acknowledged: '05 Dec 2026, 11:00',
    'In Progress': '06 Dec 2026, 08:30',
    Resolved: '',
    Closed: ''
  },
  tenantFeedback: null // 'fixed' | 'not_fixed' | null
})

const currentIndex = computed(() => steps.indexOf(ticket.value.status))

function confirmFixed() {
  ticket.value.status = 'Closed'
  ticket.value.tenantFeedback = 'fixed'
  ticket.value.timestamps.Closed = new Date().toLocaleString()
}

function reportNotFixed() {
  ticket.value.status = 'In Progress'
  ticket.value.tenantFeedback = 'not_fixed'
}
</script>

<template>
  <div class="tracking">
    <h1>{{ ticket.title }}</h1>
    <ol>
      <li
        v-for="(step, i) in steps"
        :key="step"
        :class="{ done: i < currentIndex, current: i === currentIndex }"
      >
        <div>{{ step }}</div>
        <small v-if="ticket.timestamps[step]">{{ ticket.timestamps[step] }}</small>
      </li>
    </ol>

    <div v-if="ticket.status === 'Resolved'" class="actions">
      <button type="button" @click="confirmFixed">Confirm Fixed</button>
      <button type="button" @click="reportNotFixed">Not Fixed</button>
    </div>
    <p v-if="ticket.tenantFeedback === 'fixed'">Confirmed as fixed.</p>
    <p v-if="ticket.tenantFeedback === 'not_fixed'">Marked as not fixed; landlord notified.</p>
  </div>
</template>

<style scoped>
.tracking { max-width: 360px; margin: 2rem auto; }
ol { list-style: none; padding: 0; display: flex; flex-direction: column; gap: 0.75rem; }
li { padding: 0.6rem; border-left: 4px solid #ccc; color: #888; }
li.done { border-color: #2e9e5b; color: #2e9e5b; }
li.current { border-color: #e6a700; color: black; font-weight: bold; }
small { display: block; font-size: 0.8rem; font-weight: normal; opacity: 0.85; }
.actions { display: flex; gap: 0.5rem; margin-top: 1rem; }
</style>
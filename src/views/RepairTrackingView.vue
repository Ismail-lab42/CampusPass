<script setup>
import { computed } from 'vue'
import { useRepairsStore, STEPS } from '../stores/repairs'

const props = defineProps({
  id: { type: [String, Number], default: 1 },
})

const store = useRepairsStore()
const ticket = computed(() => store.tickets.find((t) => t.id === Number(props.id)))
const currentIndex = computed(() => STEPS.indexOf(ticket.value?.status))

function timeOf(step) {
  return ticket.value?.history.find((h) => h.status === step)?.time ?? ''
}
</script>

<template>
  <div v-if="ticket" class="tracking">
    <h1>{{ ticket.title }}</h1>
    <ol>
      <li
        v-for="(step, i) in STEPS"
        :key="step"
        :class="{ done: i < currentIndex, current: i === currentIndex }"
      >
        <span>{{ step }}</span>
        <small v-if="timeOf(step)">{{ timeOf(step) }}</small>
      </li>
    </ol>

    <div v-if="ticket.status === 'Resolved'" class="confirm">
      <p>Is the problem fixed?</p>
      <button @click="store.setStatus(ticket.id, 'Closed')">Confirm Fixed</button>
      <button @click="store.setStatus(ticket.id, 'In Progress')">Not Fixed</button>
    </div>
  </div>
  <p v-else style="padding: 1rem">Ticket not found</p>
</template>

<style scoped>
.tracking { max-width: 360px; margin: 2rem auto; }
ol { list-style: none; padding: 0; display: flex; flex-direction: column; gap: 0.75rem; }
li { padding: 0.6rem; border-left: 4px solid #ccc; color: #888; display: flex; flex-direction: column; }
li small { font-weight: normal; font-size: 0.8rem; }
li.done { border-color: #2e9e5b; color: #2e9e5b; }
li.current { border-color: #e6a700; color: black; font-weight: bold; }
.confirm { display: flex; gap: 0.5rem; align-items: center; flex-wrap: wrap; margin-top: 1rem; }
.confirm p { width: 100%; margin: 0; }
button { padding: 0.6rem 1rem; font-size: 1rem; }
</style>
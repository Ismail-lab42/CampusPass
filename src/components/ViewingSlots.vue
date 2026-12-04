<script setup>
import { ref } from 'vue'

const slots = [
  { id: 1, label: 'Sat 5 Dec, 10:00 AM', available: true },
  { id: 2, label: 'Sat 5 Dec, 3:00 PM', available: true },
  { id: 3, label: 'Sun 6 Dec, 11:00 AM', available: false },
  { id: 4, label: 'Mon 7 Dec, 4:00 PM', available: true },
]

const selectedId = ref(null)
</script>

<template>
  <div class="slots">
    <h2>Book a viewing</h2>
    <button
      v-for="slot in slots"
      :key="slot.id"
      :disabled="!slot.available"
      :class="{ selected: selectedId === slot.id }"
      @click="selectedId = slot.id"
    >
      {{ slot.label }}
    </button>

	<!-- Add a a Confirmation Button -->

  </div>
</template>

<style scoped>
.slots { display: flex; flex-direction: column; gap: 0.5rem; max-width: 320px; margin: 2rem auto; }
button { padding: 0.65rem; font-size: 1rem; }
button.selected { background: #42b883; color: white; }
button:disabled { opacity: 0.4; }
</style>

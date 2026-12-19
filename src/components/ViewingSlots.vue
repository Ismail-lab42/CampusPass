<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const slots = ref([
  { id: 1, room: 'Single room near UTM Gate 1', time: 'Sat 19 Dec, 10:00 AM', booked: false },
  { id: 2, room: 'Single room near UTM Gate 1', time: 'Sat 19 Dec, 2:00 PM', booked: true },
  { id: 3, room: 'Shared room, furnished', time: 'Sun 20 Dec, 11:00 AM', booked: false },
  { id: 4, room: 'Master room with aircond', time: 'Sun 20 Dec, 4:00 PM', booked: false },
])

const myViewings = ref([])
const showAll = ref(false)

const roomFilter = computed(() => route?.query?.room || '')

const matching = computed(() =>
  slots.value.filter((s) => s.room === roomFilter.value)
)

const visible = computed(() =>
  roomFilter.value && matching.value.length > 0 && !showAll.value
    ? matching.value
    : slots.value
)

function book(slot) {
  slot.booked = true
  myViewings.value.push(slot)
}

function cancel(slot) {
  slot.booked = false
  myViewings.value = myViewings.value.filter((s) => s.id !== slot.id)
}
</script>

<template>
  <div style="padding: 1rem">
    <h1>Viewing Slots</h1>

    <p v-if="roomFilter && matching.length === 0" class="muted">
      No slots listed for "{{ roomFilter }}" yet. Showing all slots.
    </p>

    <button v-if="roomFilter && matching.length > 0" @click="showAll = !showAll">
      {{ showAll ? 'Show only ' + roomFilter : 'Show all rooms' }}
    </button>

    <div v-for="s in visible" :key="s.id" class="row">
      <span>{{ s.room }}, {{ s.time }}</span>
      <button v-if="!s.booked" @click="book(s)">Book</button>
      <button v-else-if="myViewings.includes(s)" @click="cancel(s)">Cancel</button>
      <span v-else class="taken">Taken</span>
    </div>

    <h2>My viewings</h2>
    <p v-if="myViewings.length === 0">None booked</p>
    <div v-for="s in myViewings" :key="s.id" class="row">
      {{ s.room }}, {{ s.time }}
    </div>
  </div>
</template>

<style scoped>
.row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem 0;
  border-bottom: 1px solid #eee;
}

.taken,
.muted {
  color: #888;
}

button {
  padding: 0.4rem 0.9rem;
}
</style>

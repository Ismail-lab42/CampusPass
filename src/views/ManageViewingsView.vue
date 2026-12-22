<script setup>
import { ref, computed } from 'vue'
import { useListingsStore } from '../stores/listings'
import { useViewingsStore } from '../stores/viewings'

const listings = useListingsStore()
const store = useViewingsStore()

const rooms = computed(() => [...new Set(listings.items.map((l) => l.title))])

const form = ref({ room: '', date: '', time: '10:00' })
const error = ref('')
const success = ref(false)

function addSlot() {
  error.value = ''
  success.value = false
  const today = new Date().toISOString().slice(0, 10)

  if (!form.value.room) {
    error.value = 'Choose a room'
    return
  }
  if (!form.value.date || form.value.date < today) {
    error.value = 'Choose a date that is not in the past'
    return
  }
  if (!form.value.time) {
    error.value = 'Choose a time'
    return
  }
  if (!store.addSlot({ ...form.value })) {
    error.value = 'That slot already exists'
    return
  }
  success.value = true
  form.value = { room: form.value.room, date: '', time: '10:00' }
}
</script>

<template>
  <div class="page">
    <h1>Viewing Slots</h1>
    <p class="page-sub">Offer times for students to visit your rooms.</p>

    <form class="card stack" @submit.prevent="addSlot">
      <p class="card-title">Add a slot</p>
      <select v-model="form.room">
        <option value="" disabled>Choose a room</option>
        <option v-for="r in rooms" :key="r" :value="r">{{ r }}</option>
      </select>
      <div class="toolbar">
        <input v-model="form.date" type="date" />
        <input v-model="form.time" type="time" />
      </div>
      <p v-if="error" class="error">{{ error }}</p>
      <p v-if="success" class="success">Slot added</p>
      <div><button type="submit" class="btn btn-primary">Add slot</button></div>
    </form>

    <h2>All slots ({{ store.sorted.length }})</h2>
    <div class="card">
      <div v-if="store.sorted.length === 0" class="empty">No slots yet</div>
      <div v-for="s in store.sorted" :key="s.id" class="list-row">
        <div>
          <strong>{{ s.room }}</strong>
          <p class="muted">{{ s.date }} at {{ s.time }}</p>
        </div>
        <div class="toolbar">
          <span v-if="s.bookedBy" class="chip chip-info">Booked by {{ s.bookedBy }}</span>
          <span v-else class="chip chip-ok">Free</span>
          <button v-if="!s.bookedBy" class="btn btn-sm btn-danger" @click="store.removeSlot(s.id)">Remove</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useBookingsStore } from '../stores/bookings'

const props = defineProps({
  room: { type: String, default: 'Selected room' },
})

const store = useBookingsStore()
const form = ref({ moveInDate: '', months: 6, message: '' })
const error = ref('')
const success = ref(false)

function handleSubmit() {
  error.value = ''
  success.value = false

  const today = new Date().toISOString().slice(0, 10)
  if (!form.value.moveInDate) {
    error.value = 'Please choose a move-in date'
    return
  }
  if (form.value.moveInDate < today) {
    error.value = 'Move-in date cannot be in the past'
    return
  }
  if (!form.value.months || form.value.months < 1) {
    error.value = 'Stay must be at least 1 month'
    return
  }

  store.addBooking({
    room: props.room,
    date: form.value.moveInDate,
    months: form.value.months,
    message: form.value.message,
  })
  success.value = true
  form.value = { moveInDate: '', months: 6, message: '' }
}
</script>

<template>
  <form class="booking-form" @submit.prevent="handleSubmit">
    <h2>Request a booking</h2>
    <input v-model="form.moveInDate" type="date" />
    <input v-model="form.months" type="number" min="1" placeholder="Months" />
    <textarea v-model="form.message" placeholder="Message to landlord"></textarea>
    <p v-if="error" class="error">{{ error }}</p>
    <p v-if="success" class="success">Request sent. Check My Bookings.</p>
    <button type="submit">Send request</button>
  </form>
</template>

<style scoped>
.booking-form { display: flex; flex-direction: column; gap: 0.75rem; max-width: 360px; margin: 2rem auto; }
input, textarea, button { padding: 0.65rem; font-size: 1rem; }
.error { color: #c0392b; margin: 0; }
.success { color: #2e9e5b; margin: 0; }
</style>

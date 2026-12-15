<script setup>
import { ref } from 'vue'

const form = ref({ moveInDate: '', months: 6, message: '' })

function handleSubmit() {
  // TODO (Ibrahim): validate the date, then add to the bookings list
  console.log('Booking request:', form.value)
}
</script>

<template>
  <form class="booking-form" @submit.prevent="handleSubmit">
    <h2>Request a booking</h2>
    <input v-model="form.moveInDate" type="date" />
    <input v-model="form.months" type="number" min="1" placeholder="Months" />
    <textarea v-model="form.message" placeholder="Message to landlord"></textarea>
    <button type="submit">Send request</button>
  </form>
</template>

<style scoped>
.booking-form { display: flex; flex-direction: column; gap: 0.75rem; max-width: 360px; margin: 2rem auto; }
input, textarea, button { padding: 0.65rem; font-size: 1rem; }
</style>

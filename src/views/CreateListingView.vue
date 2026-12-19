<script setup>
import { ref, computed } from 'vue'
import { useAuthStore } from '../stores/auth'
import { useListingsStore } from '../stores/listings'

const auth = useAuthStore()
const store = useListingsStore()

const owner = computed(() => auth.user?.name || auth.user?.email)
const mine = computed(() => store.items.filter((l) => l.landlord === owner.value))

const form = ref({ title: '', area: '', rent: '', roomType: 'single', availableFrom: '' })
const error = ref('')
const success = ref(false)

function submit() {
  error.value = ''
  success.value = false
  if (!form.value.title.trim() || !form.value.area.trim()) {
    error.value = 'Title and area are required'
    return
  }
  if (!form.value.rent || Number(form.value.rent) <= 0) {
    error.value = 'Enter a rent above 0'
    return
  }
  store.addListing({ ...form.value, landlord: owner.value })
  success.value = true
  form.value = { title: '', area: '', rent: '', roomType: 'single', availableFrom: '' }
}
</script>

<template>
  <div style="padding: 1rem">
    <h1>My Rooms</h1>

    <form class="form" @submit.prevent="submit">
      <h2>Create a room listing</h2>
      <input v-model="form.title" placeholder="Title" />
      <input v-model="form.area" placeholder="Area" />
      <input v-model="form.rent" type="number" placeholder="Monthly rent (RM)" />
      <select v-model="form.roomType">
        <option value="single">Single</option>
        <option value="shared">Shared</option>
        <option value="master">Master</option>
      </select>
      <input v-model="form.availableFrom" type="date" />
      <p v-if="error" class="error">{{ error }}</p>
      <p v-if="success" class="success">Listing created. Students can now find it.</p>
      <button type="submit">Create listing</button>
    </form>

    <h2>My listings ({{ mine.length }})</h2>
    <p v-if="mine.length === 0" class="muted">You haven't created any listings yet</p>
    <div v-for="l in mine" :key="l.id" class="row">
      <span>{{ l.title }} ({{ l.area }})</span>
      <span>RM{{ l.rent }}</span>
    </div>
  </div>
</template>

<style scoped>
.form { display: flex; flex-direction: column; gap: 0.75rem; max-width: 360px; margin-bottom: 2rem; }
input, select, button { padding: 0.65rem; font-size: 1rem; }
.error { color: #c0392b; margin: 0; }
.success { color: #2e9e5b; margin: 0; }
.muted { color: #888; }
.row { display: flex; justify-content: space-between; padding: 0.6rem 0; border-bottom: 1px solid #eee; }
</style>
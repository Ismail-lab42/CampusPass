<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useRepairsStore } from '../stores/repairs'

const store = useRepairsStore()
const router = useRouter()

const form = ref({ title: '', room: '', urgency: 'medium' })
const error = ref('')

function submit() {
  error.value = ''
  if (!form.value.title.trim() || !form.value.room.trim()) {
    error.value = 'Describe the problem and the room'
    return
  }
  const id = store.addTicket(form.value)
  form.value = { title: '', room: '', urgency: 'medium' }
  router.push('/repairs/' + id)
}
</script>

<template>
  <div style="padding: 1rem">
    <h1>My Repairs</h1>

    <form class="form" @submit.prevent="submit">
      <h2>Report a repair</h2>
      <input v-model="form.title" placeholder="What is broken?" />
      <input v-model="form.room" placeholder="Room" />
      <select v-model="form.urgency">
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>
      <p v-if="error" class="error">{{ error }}</p>
      <button type="submit">Submit report</button>
    </form>

    <h2>Existing tickets</h2>
    <div v-for="t in store.tickets" :key="t.id" class="row">
      <router-link :to="'/repairs/' + t.id">{{ t.title }} ({{ t.room }})</router-link>
      <span>{{ t.status }}</span>
    </div>
  </div>
</template>

<style scoped>
.form { display: flex; flex-direction: column; gap: 0.75rem; max-width: 360px; margin-bottom: 2rem; }
input, select, button { padding: 0.65rem; font-size: 1rem; }
.error { color: #c0392b; margin: 0; }
.row { display: flex; justify-content: space-between; padding: 0.6rem 0; border-bottom: 1px solid #eee; }
</style>

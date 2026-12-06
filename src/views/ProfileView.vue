<script setup>
import { ref } from 'vue'
import { useAuthStore } from '../stores/auth'

const auth = useAuthStore()

const editing = ref(false)
const form = ref({ name: '', phone: '' })
const saved = ref(false)

function startEdit() {
  form.value = { name: auth.user.name ?? '', phone: auth.user.phone ?? '' }
  editing.value = true
  saved.value = false
}

function save() {
  Object.assign(auth.user, { name: form.value.name, phone: form.value.phone })
  editing.value = false
  saved.value = true
}
</script>

<template>
  <div v-if="auth.user" style="padding: 1rem">
    <h1>Profile</h1>

    <div v-if="!editing">
      <p><strong>Name:</strong> {{ auth.user.name }}</p>
      <p><strong>Email:</strong> {{ auth.user.email }}</p>
      <p><strong>Phone:</strong> {{ auth.user.phone || 'Not set' }}</p>
      <p><strong>Role:</strong> {{ auth.user.role }}</p>
      <button @click="startEdit">Edit profile</button>
      <p v-if="saved" style="color: #2e9e5b">Profile updated</p>
    </div>

    <form v-else class="edit" @submit.prevent="save">
      <input v-model="form.name" placeholder="Name" required />
      <input v-model="form.phone" placeholder="Phone" />
      <div>
        <button type="submit">Save</button>
        <button type="button" @click="editing = false">Cancel</button>
      </div>
    </form>
  </div>
</template>

<style scoped>
.edit { display: flex; flex-direction: column; gap: 0.75rem; max-width: 320px; }
input, button { padding: 0.5rem; font-size: 1rem; }
</style>
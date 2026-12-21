<script setup>
import { ref, computed } from 'vue'
import { useAuthStore } from '../stores/auth'

const auth = useAuthStore()

const editing = ref(false)
const form = ref({ name: '', phone: '' })
const saved = ref(false)
const error = ref('')

const initial = computed(() => (auth.user?.name || auth.user?.email || '?').trim().charAt(0).toUpperCase())

function startEdit() {
  form.value = { name: auth.user.name ?? '', phone: auth.user.phone ?? '' }
  editing.value = true
  saved.value = false
  error.value = ''
}

function save() {
  if (!form.value.name.trim()) {
    error.value = 'Name cannot be empty'
    return
  }
  Object.assign(auth.user, { name: form.value.name.trim(), phone: form.value.phone.trim() })
  editing.value = false
  saved.value = true
}
</script>

<template>
  <div v-if="auth.user" class="page">
    <h1>Profile</h1>
    <p class="page-sub">Your account details.</p>

    <div class="card">
      <div class="head">
        <div class="avatar">{{ initial }}</div>
        <div>
          <p class="card-title">{{ auth.user.name || auth.user.email }}</p>
          <span class="chip chip-info role">{{ auth.user.role }}</span>
        </div>
      </div>

      <div v-if="!editing" class="details">
        <div class="list-row"><span class="muted">Name</span><span>{{ auth.user.name || 'Not set' }}</span></div>
        <div class="list-row"><span class="muted">Email</span><span>{{ auth.user.email }}</span></div>
        <div class="list-row"><span class="muted">Phone</span><span>{{ auth.user.phone || 'Not set' }}</span></div>
        <div class="list-row"><span class="muted">Role</span><span>{{ auth.user.role }}</span></div>
        <p v-if="saved" class="success">Profile updated</p>
        <button class="btn btn-primary" @click="startEdit">Edit profile</button>
      </div>

      <form v-else class="stack" @submit.prevent="save">
        <div class="field">
          <label for="name">Name</label>
          <input id="name" v-model="form.name" placeholder="Name" />
        </div>
        <div class="field">
          <label for="phone">Phone</label>
          <input id="phone" v-model="form.phone" placeholder="Phone" />
        </div>
        <p v-if="error" class="error">{{ error }}</p>
        <div class="toolbar">
          <button type="submit" class="btn btn-primary">Save</button>
          <button type="button" class="btn" @click="editing = false">Cancel</button>
        </div>
      </form>
    </div>
  </div>
</template>

<style scoped>
.head { display: flex; align-items: center; gap: 1rem; margin-bottom: 1rem; }
.avatar {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: var(--brand);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.4rem;
  font-weight: 700;
}
.role { text-transform: capitalize; }
.details .btn { margin-top: 0.75rem; }
</style>
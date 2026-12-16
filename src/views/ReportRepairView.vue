<script setup>
import { ref, onBeforeUnmount } from 'vue'

const form = ref({
  category: 'electrical',
  title: '',
  description: '',
  urgency: 'low',
  photo: null,
})

const errorMsg = ref('')
const previewUrl = ref('')

function handlePhoto(event) {
  const file = event.target.files[0] || null
  form.value.photo = file

  if (previewUrl.value) {
    URL.revokeObjectURL(previewUrl.value)
  }
  previewUrl.value = file ? URL.createObjectURL(file) : ''
}

function handleSubmit() {
  if (!form.value.title.trim() || !form.value.description.trim()) {
    errorMsg.value = 'Title and description cannot be empty.'
    return
  }

  errorMsg.value = ''
  console.log('Repair ticket:', form.value)
}

onBeforeUnmount(() => {
  if (previewUrl.value) {
    URL.revokeObjectURL(previewUrl.value)
  }
})
</script>

<template>
  <div class="repair">
    <h1>Report an Issue</h1>
    <form @submit.prevent="handleSubmit">
      <select v-model="form.category">
        <option value="electrical">Electrical</option>
        <option value="plumbing">Plumbing</option>
        <option value="furniture">Furniture</option>
        <option value="internet">Internet</option>
        <option value="other">Other</option>
      </select>

      <input v-model="form.title" placeholder="Title" />
      <textarea v-model="form.description" placeholder="Describe the problem"></textarea>

      <select v-model="form.urgency">
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>

      <input type="file" accept="image/*" @change="handlePhoto" />
      <img v-if="previewUrl" :src="previewUrl" alt="Photo preview" class="preview" />

      <p v-if="errorMsg" class="error">{{ errorMsg }}</p>

      <button type="submit">Submit</button>
    </form>
  </div>
</template>

<style scoped>
.repair { max-width: 360px; margin: 2rem auto; }
form { display: flex; flex-direction: column; gap: 0.75rem; }
input, select, textarea, button { padding: 0.65rem; font-size: 1rem; }
.preview { width: 100%; max-height: 220px; object-fit: cover; border-radius: 6px; }
.error { color: red; margin: 0; font-size: 0.9rem; }
</style>
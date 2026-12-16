<script setup>
import { ref, computed } from 'vue'
import { useAuthStore } from '../stores/auth'
import { useVerificationStore } from '../stores/verification'

const auth = useAuthStore()
const store = useVerificationStore()

const document = ref('')
const isModerator = computed(() => auth.user?.role === 'moderator')
const mine = computed(() => store.requests.filter((r) => r.landlord === (auth.user?.name || auth.user?.email)))

function submit() {
  if (!document.value.trim()) return
  store.submit(auth.user?.name || auth.user?.email, document.value.trim())
  document.value = ''
}
</script>

<template>
  <div style="padding: 1rem">
    <h1>Landlord Verification</h1>

    <div v-if="isModerator">
      <div v-for="r in store.requests" :key="r.id" class="row">
        <span>{{ r.landlord }}: {{ r.document }}</span>
        <span class="chip" :class="r.status">{{ r.status }}</span>
        <span>
          <button @click="store.setStatus(r.id, 'verified')">Verify</button>
          <button @click="store.setStatus(r.id, 'rejected')">Reject</button>
        </span>
      </div>
    </div>

    <div v-else>
      <form class="form" @submit.prevent="submit">
        <input v-model="document" placeholder="Document name (e.g. Title deed)" />
        <button type="submit">Submit for verification</button>
      </form>
      <p v-if="mine.length === 0">No submissions yet</p>
      <div v-for="r in mine" :key="r.id" class="row">
        <span>{{ r.document }}</span>
        <span class="chip" :class="r.status">{{ r.status }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.form { display: flex; gap: 0.5rem; margin-bottom: 1rem; }
.row { display: flex; justify-content: space-between; align-items: center; gap: 1rem; padding: 0.75rem 0; border-bottom: 1px solid #eee; }
.chip { padding: 0.2rem 0.6rem; border-radius: 999px; font-size: 0.85rem; color: white; }
.pending { background: #e6a700; }
.verified { background: #2e9e5b; }
.rejected { background: #c0392b; }
input, button { padding: 0.5rem; font-size: 1rem; }
</style>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { useRepairsStore, CATEGORIES } from '../stores/repairs'
const auth = useAuthStore()
const store = useRepairsStore()
const router = useRouter()
const me = computed(() => auth.user?.name || auth.user?.email)
// sample tickets have no reportedBy, so everyone still sees them
const myTickets = computed(() => store.tickets.filter((t) => !t.reportedBy || t.reportedBy === me.value))
const filter = ref('open')
const filters = [
 { value: 'open', label: 'Open' },
 { value: 'closed', label: 'Closed' },
 { value: 'all', label: 'All' },
]
const shown = computed(() =>
 myTickets.value.filter((t) => {
 if (filter.value === 'open') return t.status !== 'Closed'
 if (filter.value === 'closed') return t.status === 'Closed'
 return true
 })
)
const form = ref({
 title: '',
 room: '',
 category: 'Plumbing',
 urgency: 'medium',
 description: '',
 preferredTime: 'Anytime',
})
const error = ref('')
function submit() {
 error.value = ''
 if (!form.value.title.trim() || !form.value.room.trim()) {
 error.value = 'Enter what is broken and the room'
 return
 }
 if (form.value.description.trim().length < 10) {
 error.value = 'Describe the problem in at least 10 characters'
 return
 }
 const id = store.addTicket({
 ...form.value,
 title: form.value.title.trim(),
 room: form.value.room.trim(),
 description: form.value.description.trim(),
 reportedBy: me.value,
 })
 form.value = {
 title: '',
 room: '',
 category: 'Plumbing',
 urgency: 'medium',
 description: '',
 preferredTime: 'Anytime',
 }
 router.push('/repairs/' + id)
}
</script>
<template>
 <div class="page">
 <h1>My Repairs</h1>
 <p class="page-sub">Report a problem and follow it until it is fixed.</p>
 <form class="card stack" @submit.prevent="submit">
 <p class="card-title">Report a repair</p>
 <input v-model="form.title" placeholder="What is broken?" />
 <div class="toolbar">
 <input v-model="form.room" placeholder="Room" />
 <select v-model="form.category">
 <option v-for="c in CATEGORIES" :key="c" :value="c">{{ c }}</option>
 </select>
 <select v-model="form.urgency">
 <option value="low">Low urgency</option>
 <option value="medium">Medium urgency</option>
 <option value="high">High urgency</option>
 </select>
 </div>
 <textarea
 v-model="form.description"
 placeholder="Describe the problem so the landlord knows what to bring"
 ></textarea>
 <div class="field">
 <label for="when">Best time for the landlord to visit</label>
 <select id="when" v-model="form.preferredTime">
 <option>Anytime</option>
 <option>Morning</option>
 <option>Afternoon</option>
 <option>Evening</option>
 </select>
 </div>
 <p v-if="error" class="error">{{ error }}</p>
 <div><button type="submit" class="btn btn-primary">Submit report</button></div>
 </form>
 <div class="row-between">
 <h2>My tickets ({{ shown.length }})</h2>
 <div class="toolbar">
 <button
 v-for="f in filters"
 :key="f.value"
 class="btn btn-sm"
 :class="{ 'btn-primary': filter === f.value }"
 @click="filter = f.value"
 >
 {{ f.label }}
 </button>
 </div>
 </div>
 <div v-if="shown.length === 0" class="empty">No tickets here</div>
 <router-link v-for="t in shown" :key="t.id" :to="'/repairs/' + t.id" class="card ticket">
 <div>
 <p class="card-title">{{ t.title }}</p>
 <p class="muted">{{ t.room }}<span v-if="t.category"> · {{ t.category }}</span></p>
 </div>
 <div class="toolbar">
  <span class="chip" :class="t.urgency">{{ t.urgency }}</span>
 <span class="chip chip-info">{{ t.status }}</span>
 </div>
 </router-link>
 </div>
</template>
<style scoped>
.ticket {
 display: flex;
 justify-content: space-between;
 align-items: center;
 gap: 1rem;
 text-decoration: none;
 color: inherit;
}
.ticket:hover { border-color: var(--brand); }
.ticket p { margin: 0; }
.ticket .toolbar { margin-bottom: 0; }
</style>
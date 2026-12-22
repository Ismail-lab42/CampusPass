<script setup>
import { ref, computed } from 'vue'
import { useAuthStore } from '../stores/auth'
import { useRepairsStore, STEPS } from '../stores/repairs'
const props = defineProps({
 id: { type: [String, Number], default: 1 },
})
const auth = useAuthStore()
const store = useRepairsStore()
const ticket = computed(() => store.tickets.find((t) => t.id === Number(props.id)))
const currentIndex = computed(() => STEPS.indexOf(ticket.value?.status))
const me = computed(() => auth.user?.name || auth.user?.email || 'Someone')
const isStudent = computed(() => auth.user?.role === 'student')
const comment = ref('')
function timeOf(step) {
 return ticket.value?.history.find((h) => h.status === step)?.time ?? ''
}
function send() {
 store.addComment(ticket.value.id, { author: me.value, role: auth.user?.role, text: comment.value })
 comment.value = ''
}
</script>
<template>
 <div v-if="ticket" class="page">
 <h1>{{ ticket.title }}</h1>
 <p class="page-sub">{{ ticket.room }}<span v-if="ticket.category"> · {{ ticket.category }}</span></p>
 <div class="card">
 <div class="toolbar">
 <span class="chip" :class="ticket.urgency">{{ ticket.urgency }} urgency</span>
 <span class="chip chip-info">{{ ticket.status }}</span>
 </div>
 <p v-if="ticket.description">{{ ticket.description }}</p>
 <p v-if="ticket.preferredTime" class="muted">Best time to visit: {{ ticket.preferredTime }}</p>
 <p v-if="ticket.reportedBy" class="muted">Reported by {{ ticket.reportedBy }}</p>
 </div>
 <h2>Progress</h2>
 <div class="card">
 <ol class="timeline">
 <li
 v-for="(step, i) in STEPS"
 :key="step"
 :class="{ done: i < currentIndex, current: i === currentIndex }"
 >
 <span>{{ step }}</span>
 <small v-if="timeOf(step)">{{ timeOf(step) }}</small>
 </li>
 </ol>
 <div v-if="isStudent && ticket.status === 'Resolved'" class="confirm">
  <p>Is the problem fixed?</p>
 <div class="toolbar">
 <button class="btn btn-primary btn-sm" @click="store.setStatus(ticket.id, 'Closed')">
 Confirm Fixed
 </button>
 <button class="btn btn-sm btn-danger" @click="store.setStatus(ticket.id, 'In Progress')">
 Not Fixed
 </button>
 </div>
 </div>
 </div>
 <h2>Messages ({{ ticket.comments.length }})</h2>
 <div class="card">
 <p v-if="ticket.comments.length === 0" class="muted">No messages yet</p>
 <div v-for="c in ticket.comments" :key="c.id" class="msg" :class="{ mine: c.author === me }">
 <p class="who">{{ c.author }} <span class="muted">· {{ c.role }} · {{ c.time }}</span></p>
 <p>{{ c.text }}</p>
 </div>
 <form class="toolbar send" @submit.prevent="send">
 <input v-model="comment" class="grow" placeholder="Write a message" />
 <button type="submit" class="btn btn-primary" :disabled="!comment.trim()">Send</button>
 </form>
 </div>
 </div>
 <div v-else class="page"><div class="empty">Ticket not found</div></div>
</template>
<style scoped>
.timeline { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 0.6rem; }
.timeline li {
 padding: 0.5rem 0.75rem;
 border-left: 4px solid var(--line);
 color: var(--muted);
 display: flex;
 flex-direction: column;
}
.timeline li small { font-size: 0.8rem; }
.timeline li.done { border-color: var(--ok); color: var(--ok); }
.timeline li.current { border-color: var(--warn); color: var(--ink); font-weight: 600; }
.confirm { margin-top: 1rem; }
.msg { padding: 0.5rem 0.75rem; border-radius: 8px; background: #f3f4f6; margin-bottom: 0.6rem; }
.msg.mine { background: var(--brand-soft); }
.msg p { margin: 0; }
.who { font-weight: 600; font-size: 0.9rem; }
.send { margin: 0.75rem 0 0; }
.grow { flex: 1; min-width: 180px; }
</style>
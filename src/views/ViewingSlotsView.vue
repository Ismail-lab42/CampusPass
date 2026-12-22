<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { useViewingsStore } from '../stores/viewings'

const route = useRoute()
const auth = useAuthStore()
const store = useViewingsStore()

const me = computed(() => auth.user?.name || auth.user?.email)
const showAll = ref(false)

const roomFilter = computed(() => route?.query?.room || '')
const matching = computed(() => store.sorted.filter((s) => s.room === roomFilter.value))
const visible = computed(() =>
  roomFilter.value && matching.value.length > 0 && !showAll.value ? matching.value : store.sorted
)
const myViewings = computed(() => store.sorted.filter((s) => s.bookedBy === me.value))
</script>

<template>
  <div class="page">
    <h1>Viewing Slots</h1>
    <p class="page-sub">Pick a time to see a room in person.</p>

    <p v-if="roomFilter && matching.length === 0" class="muted">
      No slots listed for "{{ roomFilter }}" yet. Showing all slots.
    </p>
    <div v-if="roomFilter && matching.length > 0" class="toolbar">
      <span class="muted">Showing {{ showAll ? 'all rooms' : roomFilter }}</span>
      <button class="btn btn-sm" @click="showAll = !showAll">
        {{ showAll ? 'Show only ' + roomFilter : 'Show all rooms' }}
      </button>
    </div>

    <div class="card">
      <div v-if="visible.length === 0" class="empty">No viewing slots yet</div>
      <div v-for="s in visible" :key="s.id" class="list-row">
        <div>
          <strong>{{ s.room }}</strong>
          <p class="muted">{{ s.date }} at {{ s.time }}</p>
        </div>
        <button v-if="!s.bookedBy" class="btn btn-primary btn-sm" @click="store.book(s.id, me)">Book</button>
        <button v-else-if="s.bookedBy === me" class="btn btn-sm btn-danger" @click="store.cancel(s.id, me)">
          Cancel
        </button>
        <span v-else class="chip chip-grey">Taken</span>
      </div>
    </div>

    <h2>My viewings</h2>
    <div v-if="myViewings.length === 0" class="empty">You have not booked a viewing</div>
    <div v-for="s in myViewings" :key="s.id" class="card">
      <p class="card-title">{{ s.room }}</p>
      <p class="muted">{{ s.date }} at {{ s.time }}</p>
    </div>
  </div>
</template>

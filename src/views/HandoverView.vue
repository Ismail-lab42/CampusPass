<script setup>
import { ref, computed } from 'vue'

import { useAuthStore } from '../stores/auth'
import { useHandoversStore } from '../stores/handovers'

const auth = useAuthStore()
const store = useHandoversStore()

const me = computed(() => auth.user?.name || auth.user?.email)
const tab = ref('browse')
const browse = computed(() => store.items.filter((h) => h.owner !== me.value && h.status === 'open'))
const mine = computed(() => store.items.filter((h) => h.owner === me.value))

// request a takeover
const openId = ref(null)
const message = ref('')

function myRequest(h) {
  return h.requests.find((r) => r.junior === me.value)
}

function startRequest(h) {
  openId.value = h.id
  message.value = ''
}

function sendRequest(h) {
  store.requestTakeover(h.id, me.value, message.value.trim())
  openId.value = null
}

// post my own room for handover
const form = ref({ room: '', moveOut: '', rent: '', belongings: '', note: '' })
const error = ref('')
const success = ref(false)

function submitPost() {
  error.value = ''
  success.value = false

  const today = new Date().toISOString().slice(0, 10)

  if (!form.value.room.trim()) {
    error.value = 'Enter the room name'
    return
  }

  if (!form.value.moveOut || form.value.moveOut < today) {
    error.value = 'Choose a move-out date that is not in the past'
    return
  }

  if (!form.value.rent || Number(form.value.rent) <= 0) {
    error.value = 'Enter the monthly rent'
    return
  }

  store.post({
    owner: me.value,
    room: form.value.room.trim(),
    moveOut: form.value.moveOut,
    rent: form.value.rent,
    belongings: form.value.belongings
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean),
    note: form.value.note.trim(),
  })

  form.value = { room: '', moveOut: '', rent: '', belongings: '', note: '' }
  success.value = true
}

function chipFor(status) {
  if (status === 'accepted' || status === 'open') return 'chip-ok'
  if (status === 'declined' || status === 'withdrawn') return 'chip-bad'
  if (status === 'handed over') return 'chip-info'
  return 'chip-warn'
}
</script>

<template>
  <div class="page">
    <h1>Senior-to-junior handover</h1>
    <p class="page-sub">Graduating seniors pass their room, belongings and tips to a junior.</p>

    <div class="tabs">
      <button class="tab" :class="{ active: tab === 'browse' }" @click="tab = 'browse'">
        Available handovers ({{ browse.length }})
      </button>

      <button class="tab" :class="{ active: tab === 'mine' }" @click="tab = 'mine'">
        My handover ({{ mine.length }})
      </button>
    </div>

    <!-- browse -->
    <div v-if="tab === 'browse'">
      <div v-if="browse.length === 0" class="empty">
        No handovers available right now
      </div>

      <div v-for="h in browse" :key="h.id" class="card">
        <div class="row-between">
          <div>
            <p class="card-title">{{ h.room }}</p>
            <p class="muted">
              From {{ h.owner }} · moving out {{ h.moveOut }} · RM{{ h.rent }} / month
            </p>
          </div>

          <span v-if="myRequest(h)" class="chip" :class="chipFor(myRequest(h).status)">
            Your request: {{ myRequest(h).status }}
          </span>

          <button
            v-else-if="openId !== h.id"
            class="btn btn-primary btn-sm"
            @click="startRequest(h)"
          >
            Request takeover
          </button>
        </div>

        <p v-if="h.belongings.length">
          <strong>Passing on:</strong> {{ h.belongings.join(', ') }}
        </p>
        <p v-if="h.note" class="muted">"{{ h.note }}"</p>

        <div v-if="openId === h.id" class="stack">
          <textarea
            v-model="message"
            placeholder="Introduce yourself to the senior"
          ></textarea>

          <div class="toolbar">
            <button class="btn btn-primary btn-sm" @click="sendRequest(h)">
              Send request
            </button>
            <button class="btn btn-sm" @click="openId = null">
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- mine -->
    <div v-else>
      <form class="card stack" @submit.prevent="submitPost">
        <p class="card-title">Hand over my room</p>

        <input v-model="form.room" placeholder="Room name" />

        <div class="toolbar">
          <div class="field">
            <label for="moveOut">Move-out date</label>
            <input id="moveOut" v-model="form.moveOut" type="date" />
          </div>

          <div class="field">
            <label for="rent">Monthly rent (RM)</label>
            <input id="rent" v-model="form.rent" type="number" min="0" />
          </div>
        </div>

        <input
          v-model="form.belongings"
          placeholder="Belongings you are passing on, separated by commas"
        />
        <textarea v-model="form.note" placeholder="Tips for the next tenant"></textarea>

        <p v-if="error" class="error">{{ error }}</p>
        <p v-if="success" class="success">
          Handover posted. Juniors can now request it.
        </p>

        <div>
          <button type="submit" class="btn btn-primary">Post handover</button>
        </div>
      </form>

      <h2>My posts</h2>

      <div v-if="mine.length === 0" class="empty">
        You have not posted a handover yet
      </div>

      <div v-for="h in mine" :key="h.id" class="card">
        <div class="row-between">
          <div>
            <p class="card-title">{{ h.room }}</p>
            <p class="muted">
              Moving out {{ h.moveOut }} · RM{{ h.rent }} / month
            </p>
          </div>

          <div class="toolbar">
            <span class="chip" :class="chipFor(h.status)">{{ h.status }}</span>
            <button
              v-if="h.status === 'open'"
              class="btn btn-sm btn-danger"
              @click="store.withdraw(h.id)"
            >
              Withdraw
            </button>
          </div>
        </div>

        <p v-if="h.requests.length === 0" class="muted">No requests yet</p>

        <div v-for="r in h.requests" :key="r.id" class="list-row">
          <div>
            <strong>{{ r.junior }}</strong>
            <p v-if="r.message" class="muted">{{ r.message }}</p>
          </div>

          <div v-if="r.status === 'pending' && h.status === 'open'" class="toolbar">
            <button
              class="btn btn-primary btn-sm"
              @click="store.respond(h.id, r.id, 'accepted')"
            >
              Accept
            </button>
            <button
              class="btn btn-sm"
              @click="store.respond(h.id, r.id, 'declined')"
            >
              Decline
            </button>
          </div>

          <span v-else class="chip" :class="chipFor(r.status)">
            {{ r.status }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>